
"use client";

import { useCallback, useRef, useState } from "react";

const getErrorMessage = (error: unknown): string => {
  const name = error instanceof DOMException ? error.name : "";

  if (name === "NotAllowedError") {
    return "Camera/mic access is blocked. Allow it in your browser's site settings, then retry.";
  }

  if (name === "NotFoundError") {
    return "No camera or microphone found.";
  }

  if (name === "NotReadableError") {
    return "Your camera or mic may be in use by another app.";
  }

  return "Could not access camera or microphone.";
};

const createAbortError = (): DOMException =>
  new DOMException("Media request was cancelled.", "AbortError");

export function useLocalMedia() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRequesting, setIsRequesting] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const requestRef = useRef(0);
  const enabledRef = useRef({ audio: false, video: false });
  const devicesRef = useRef<{ audio?: string; video?: string }>({});

  const acquire = useCallback(async (): Promise<MediaStream> => {
    if (streamRef.current?.active) {
      return streamRef.current;
    }

    const requestId = ++requestRef.current;

    setIsRequesting(true);
    setError(null);

    const { audio, video } = devicesRef.current;

    const audioConstraint: MediaTrackConstraints | boolean = audio
      ? { deviceId: { exact: audio } }
      : true;

    const videoConstraint: MediaTrackConstraints | boolean = video
      ? { deviceId: { exact: video } }
      : true;

    const attempts: MediaStreamConstraints[] = [
      { audio: audioConstraint, video: videoConstraint },
      { audio: audioConstraint },
      { video: videoConstraint },
    ];

    let media: MediaStream | null = null;
    let failure: unknown;

    try {
      for (const constraints of attempts) {
        try {
          media = await navigator.mediaDevices.getUserMedia(constraints);
          break;
        } catch (err) {
          failure ??= err;
        }
      }

      if (requestId !== requestRef.current) {
        media?.getTracks().forEach((track) => track.stop());
        throw createAbortError();
      }

      if (!media || media.getTracks().length === 0) {
        throw failure ?? new Error("No camera or microphone is available.");
      }

      media.getAudioTracks().forEach((track) => {
        track.enabled = enabledRef.current.audio;
      });

      media.getVideoTracks().forEach((track) => {
        track.enabled = enabledRef.current.video;
      });

      streamRef.current = media;
      setStream(media);

      return media;
    } catch (err) {
      if (requestId === requestRef.current) {
        setError(getErrorMessage(err));
      }

      throw err;
    } finally {
      if (requestId === requestRef.current) {
        setIsRequesting(false);
      }
    }
  }, []);

  const release = useCallback(() => {
    requestRef.current += 1;

    streamRef.current?.getTracks().forEach((track) => track.stop());

    streamRef.current = null;
    enabledRef.current = { audio: false, video: false };

    setStream(null);
    setError(null);
    setIsRequesting(false);
    setIsAudioOn(false);
    setIsVideoOn(false);
  }, []);

  const toggleAudio = useCallback(() => {
    const enabled = !enabledRef.current.audio;

    enabledRef.current.audio = enabled;

    streamRef.current?.getAudioTracks().forEach((track) => {
      track.enabled = enabled;
    });

    setIsAudioOn(enabled);
  }, []);

  const toggleVideo = useCallback(async () => {
    const enabled = !enabledRef.current.video;

    if (enabled && !streamRef.current?.active) {
      enabledRef.current.video = true;
      setIsVideoOn(true);

      try {
        await acquire();
      } catch (err) {
        enabledRef.current.video = false;
        setIsVideoOn(false);
        throw err;
      }

      return;
    }

    enabledRef.current.video = enabled;

    streamRef.current?.getVideoTracks().forEach((track) => {
      track.enabled = enabled;
    });

    setIsVideoOn(enabled);
  }, [acquire]);

  const changeDevice = useCallback(
    (kind: "audio" | "video", deviceId: string) => {
      devicesRef.current[kind] = deviceId;
    },
    [],
  );

  return {
    stream,
    error,
    isRequesting,
    isAudioOn,
    isVideoOn,
    acquire,
    release,
    toggleAudio,
    toggleVideo,
    changeDevice,
  };
}
