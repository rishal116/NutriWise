
"use client";

import { Copy, Mic, MicOff, Sparkles, Video, VideoOff } from "lucide-react";
import { useEffect, useState } from "react";

import ControlButton from "./ControlButton";
import { useDevices, useMicLevel } from "./usePreJoinDevices";
import VideoTile from "./VideoTile";

interface PreJoinProps {
  roomId: string;
  stream: MediaStream | null;
  isAudioOn: boolean;
  isVideoOn: boolean;
  isJoining: boolean;
  isRequesting?: boolean;
  error: string | null;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
  onDeviceChange?: (
    kind: "audio" | "video",
    deviceId: string,
  ) => void;
  onRetry?: () => void;
  onJoin: () => void;
  onBack: () => void;
}

type BlurTrack = MediaStreamTrack & {
  getCapabilities?: () => {
    backgroundBlur?: boolean[];
  };
};

const PreJoin = ({
  roomId,
  stream,
  isAudioOn,
  isVideoOn,
  isJoining,
  isRequesting = false,
  error,
  onToggleAudio,
  onToggleVideo,
  onDeviceChange,
  onRetry,
  onJoin,
  onBack,
}: PreJoinProps) => {
  const devices = useDevices(stream);
  const level = useMicLevel(stream, isAudioOn);

  const [isBlurOn, setIsBlurOn] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const audioTrack = stream?.getAudioTracks()[0];
  const videoTrack = stream?.getVideoTracks()[0] as BlurTrack | undefined;

  const blurOptions = videoTrack?.getCapabilities?.().backgroundBlur;

  const canBlur =
    !!blurOptions?.includes(true) && blurOptions.includes(false);

  useEffect(() => {
    const settings = videoTrack?.getSettings() as
      | { backgroundBlur?: boolean }
      | undefined;

    setIsBlurOn(Boolean(settings?.backgroundBlur));
  }, [videoTrack]);

  const toggleBlur = async () => {
    if (!videoTrack || !canBlur) return;

    try {
      await videoTrack.applyConstraints({
        backgroundBlur: !isBlurOn,
      } as MediaTrackConstraints);

      setIsBlurOn((current) => !current);
    } catch {
      // Keep the current state when the device rejects the constraint.
    }
  };

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  };

  const selects = [
    {
      kind: "audio",
      label: "Microphone",
      type: "audioinput",
      track: audioTrack,
    },
    {
      kind: "video",
      label: "Camera",
      type: "videoinput",
      track: videoTrack,
    },
  ] as const;

  return (
    <div className="h-full w-full overflow-y-auto bg-white">
      <div className="mx-auto grid min-h-full max-w-6xl content-center gap-6 p-4 md:p-8 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-10">
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-2xl bg-slate-800 ring-1 ring-emerald-100">
            <VideoTile
              stream={stream}
              muted
              mirrored
              videoOff={!videoTrack || !isVideoOn}
              offText={
                isRequesting ? "Starting camera…" : "Camera is off"
              }
              className="relative aspect-video w-full"
            />

            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-3">
              <ControlButton
                label={isAudioOn ? "Mute" : "Unmute"}
                variant={isAudioOn && audioTrack ? "default" : "off"}
                onClick={onToggleAudio}
              >
                {isAudioOn && audioTrack ? (
                  <Mic size={20} />
                ) : (
                  <MicOff size={20} />
                )}
              </ControlButton>

              <ControlButton
                label={
                  isVideoOn ? "Turn camera off" : "Turn camera on"
                }
                variant={isVideoOn && videoTrack ? "default" : "off"}
                onClick={onToggleVideo}
              >
                {isVideoOn && videoTrack ? (
                  <Video size={20} />
                ) : (
                  <VideoOff size={20} />
                )}
              </ControlButton>

              {canBlur && (
                <ControlButton
                  label={
                    isBlurOn ? "Turn blur off" : "Blur background"
                  }
                  variant="default"
                  onClick={toggleBlur}
                >
                  <Sparkles
                    size={20}
                    className={
                      isBlurOn ? "text-emerald-400" : ""
                    }
                  />
                </ControlButton>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Mic size={14} />

            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-emerald-50">
              <div
                className="h-full bg-emerald-500 transition-[width] duration-100"
                style={{
                  width: `${isAudioOn ? level : 0}%`,
                }}
              />
            </div>

            <span>
              {!audioTrack
                ? "No mic"
                : isAudioOn
                  ? "Speak to test"
                  : "Muted"}
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {selects.map(({ kind, label, type, track }) => (
              <label
                key={kind}
                className="min-w-0 text-xs font-medium text-slate-500"
              >
                {label}

                <select
                  value={track?.getSettings().deviceId ?? ""}
                  disabled={
                    !track ||
                    isRequesting ||
                    !onDeviceChange
                  }
                  onChange={(event) =>
                    onDeviceChange?.(kind, event.target.value)
                  }
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-sm text-slate-700 outline-none focus:border-emerald-500 disabled:opacity-50"
                >
                  {!track && (
                    <option value="">Unavailable</option>
                  )}

                  {devices
                    .filter(
                      (device) =>
                        device.kind === type && device.deviceId,
                    )
                    .map((device) => (
                      <option
                        key={device.deviceId}
                        value={device.deviceId}
                      >
                        {device.label || label}
                      </option>
                    ))}
                </select>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">
            Ready to join?
          </h1>

          <button
            type="button"
            onClick={copyRoomId}
            className="flex max-w-full items-center gap-2 text-xs text-slate-500 hover:text-emerald-700"
          >
            <span className="break-all font-mono">
              {roomId}
            </span>

            <Copy size={14} className="shrink-0" />

            {isCopied && <span>Copied</span>}
          </button>

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              <p>{error}</p>

              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-1 font-semibold underline"
                >
                  Retry
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onJoin}
            disabled={isJoining || isRequesting}
            className="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {isJoining
              ? "Joining…"
              : isRequesting
                ? "Waiting for permission…"
                : "Join now"}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="text-sm text-slate-500 hover:text-slate-800"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreJoin;
