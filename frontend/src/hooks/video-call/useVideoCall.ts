"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";

import {
  joinVideoRoom,
  leaveVideoRoom,
  sendAnswer,
  sendIceCandidate,
  onAnswer,
  onCallReady,
  onIceCandidate,
  onJoinedAsSecond,
  onOffer,
  onPeerLeft,
  onRoomFull,
  onWaitingForPeer,
  onVideoParticipantJoined,
  onVideoRoomError,
  notifyVideoCallConnected,
  type Unsubscribe,
  type VideoCallParticipant,
} from "@/socket/video.socket";

import { RTC_CONFIG, describeCallError } from "@/lib/webrtc/config";
import { ensureSocket } from "@/lib/webrtc/ensureSocket";
import { flushPendingIce, sendNewOffer } from "@/lib/webrtc/signaling";
import { useLocalMedia } from "./useLocalMedia";

export type CallStatus =
  "idle" | "joining" | "waiting" | "connecting" | "connected" | "reconnecting";

export const useVideoCall = (roomId: string) => {
  const {
    stream: localStream,
    isAudioOn,
    isVideoOn,
    acquire,
    release,
    toggleAudio: toggleAudioRaw,
    toggleVideo: toggleVideoRaw,
  } = useLocalMedia();

  const socketRef = useRef<Socket | null>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const pendingIceRef = useRef<RTCIceCandidateInit[]>([]);
  const unsubscribersRef = useRef<Unsubscribe[]>([]);

  const joinedRef = useRef(false);
  const joiningRef = useRef(false);
  const isOffererRef = useRef(false);

  const [socket, setSocket] = useState<Socket | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [remoteParticipant, setRemoteParticipant] =
    useState<VideoCallParticipant | null>(null);

  const [status, setStatus] = useState<CallStatus>("idle");
  const [isJoined, setIsJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const closePeer = useCallback(() => {
    const peer = peerRef.current;

    if (peer) {
      peer.onicecandidate = null;
      peer.ontrack = null;
      peer.onconnectionstatechange = null;
      peer.close();
    }

    peerRef.current = null;
    pendingIceRef.current = [];
    setRemoteStream(null);
  }, []);

  const createPeer = useCallback(
    (activeSocket: Socket, media: MediaStream): RTCPeerConnection => {
      closePeer();

      const peer = new RTCPeerConnection(RTC_CONFIG);

      media.getTracks().forEach((track) => {
        peer.addTrack(track, media);
      });

      peer.onicecandidate = ({ candidate }) => {
        if (!candidate) return;

        sendIceCandidate(activeSocket, {
          roomId,
          candidate: candidate.toJSON(),
        });
      };

      peer.ontrack = ({ streams }) => {
        const remoteMedia = streams[0];

        if (remoteMedia) {
          setRemoteStream(remoteMedia);
        }
      };

      peer.onconnectionstatechange = () => {
        if (peerRef.current !== peer) return;

        switch (peer.connectionState) {
          case "connected":
            setStatus("connected");
            notifyVideoCallConnected(activeSocket, roomId);
            break;

          case "disconnected":
            setStatus("reconnecting");
            break;

          case "failed":
            setStatus("reconnecting");

            if (isOffererRef.current) {
              void sendNewOffer(activeSocket, peer, roomId, true).catch(() => {
                setError("Connection lost. Please leave and rejoin.");
              });
            }
            break;

          case "closed":
            setRemoteStream(null);
            break;

          default:
            break;
        }
      };

      peerRef.current = peer;

      return peer;
    },
    [roomId, closePeer],
  );

  const teardown = useCallback(() => {
    unsubscribersRef.current.forEach((unsubscribe) => unsubscribe());
    unsubscribersRef.current = [];

    closePeer();
    release();

    joinedRef.current = false;
    isOffererRef.current = false;
    socketRef.current = null;

    setSocket(null);
    setRemoteParticipant(null);
    setIsJoined(false);
    setStatus("idle");
  }, [closePeer, release]);

  const leave = useCallback(() => {
    if (joinedRef.current && socketRef.current) {
      leaveVideoRoom(socketRef.current, roomId);
    }

    teardown();
  }, [roomId, teardown]);

  const prepareMedia = useCallback(async () => {
    setError(null);

    try {
      const media = await acquire();

      if (!media.active || media.getTracks().length === 0) {
        throw new Error("Camera or microphone is not available.");
      }
    } catch (err) {
      setError(describeCallError(err));
    }
  }, [acquire]);

  const join = useCallback(async () => {
    if (!roomId || joinedRef.current || joiningRef.current) return;

    joiningRef.current = true;
    setError(null);
    setStatus("joining");
    setRemoteParticipant(null);

    try {
      const activeSocket = await ensureSocket();
      const media = await acquire();

      if (!media.active || media.getTracks().length === 0) {
        throw new Error("Camera or microphone is not available.");
      }

      socketRef.current = activeSocket;
      setSocket(activeSocket);

      const subscriptions: Unsubscribe[] = [
        onWaitingForPeer(activeSocket, () => {
          setStatus("waiting");
        }),

        onJoinedAsSecond(activeSocket, () => {
          setStatus("connecting");
        }),

        onRoomFull(activeSocket, () => {
          teardown();
          setError("This call already has two participants.");
        }),

        onVideoParticipantJoined(activeSocket, (participant) => {
          setRemoteParticipant(participant);
        }),

        onVideoRoomError(activeSocket, ({ message }) => {
          setError(message);
        }),

        onCallReady(activeSocket, () => {
          isOffererRef.current = true;
          setStatus("connecting");

          const peer = createPeer(activeSocket, media);

          void sendNewOffer(activeSocket, peer, roomId).catch(() => {
            setError("Could not start the call. Please try again.");
          });
        }),

        onOffer(activeSocket, async ({ offer }) => {
          setStatus("connecting");

          let peer = peerRef.current;

          if (!peer) {
            isOffererRef.current = false;
            peer = createPeer(activeSocket, media);
          }

          try {
            await peer.setRemoteDescription(offer);

            await flushPendingIce(peer, pendingIceRef.current);

            const answer = await peer.createAnswer();

            await peer.setLocalDescription(answer);

            sendAnswer(activeSocket, {
              roomId,
              answer,
            });
          } catch {
            setError("Could not answer the call. Please try again.");
          }
        }),

        onAnswer(activeSocket, async ({ answer }) => {
          const peer = peerRef.current;

          if (!peer || peer.signalingState !== "have-local-offer") {
            return;
          }

          try {
            await peer.setRemoteDescription(answer);

            await flushPendingIce(peer, pendingIceRef.current);
          } catch {
            setError("Could not complete the connection. Please try again.");
          }
        }),

        onIceCandidate(activeSocket, async ({ candidate }) => {
          if (!candidate) return;

          const peer = peerRef.current;

          if (peer?.remoteDescription) {
            try {
              await peer.addIceCandidate(candidate);
            } catch {
              // Ignore candidates belonging to a closed peer connection.
            }
          } else {
            pendingIceRef.current.push(candidate);
          }
        }),

        onPeerLeft(activeSocket, () => {
          closePeer();
          setRemoteParticipant(null);
          setStatus("waiting");
        }),
      ];

      unsubscribersRef.current = subscriptions;

      const handleDisconnect = () => {
        if (joinedRef.current) {
          setStatus("reconnecting");
        }
      };

      const handleReconnect = () => {
        if (!joinedRef.current) return;

        closePeer();
        setRemoteParticipant(null);
        setStatus("joining");

        joinVideoRoom(activeSocket, roomId);
      };

      activeSocket.on("disconnect", handleDisconnect);
      activeSocket.on("connect", handleReconnect);

      unsubscribersRef.current.push(
        () => activeSocket.off("disconnect", handleDisconnect),
        () => activeSocket.off("connect", handleReconnect),
      );

      joinedRef.current = true;
      setIsJoined(true);

      joinVideoRoom(activeSocket, roomId);
    } catch (err) {
      teardown();
      setError(describeCallError(err));
    } finally {
      joiningRef.current = false;
    }
  }, [roomId, acquire, createPeer, closePeer, teardown]);

  const toggleAudio = useCallback(() => {
    toggleAudioRaw();
  }, [toggleAudioRaw]);

  const toggleVideo = useCallback(async () => {
    setError(null);

    try {
      await toggleVideoRaw();
    } catch (err) {
      setError(describeCallError(err));
    }
  }, [toggleVideoRaw]);

  useEffect(() => {
    return leave;
  }, [leave]);

  return {
    socket,
    localStream,
    remoteStream,
    remoteParticipant,
    status,
    isJoined,
    error,
    isAudioOn,
    isVideoOn,
    join,
    leave,
    prepareMedia,
    toggleAudio,
    toggleVideo,
  };
};
