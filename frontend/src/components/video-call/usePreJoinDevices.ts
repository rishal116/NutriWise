import { useEffect, useState } from "react";

export function useDevices(stream: MediaStream | null) {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    const load = async () =>
      setDevices(await navigator.mediaDevices.enumerateDevices());
    void load();
    navigator.mediaDevices.addEventListener("devicechange", load);
    return () =>
      navigator.mediaDevices.removeEventListener("devicechange", load);
  }, [stream]);

  return devices;
}

export function useMicLevel(stream: MediaStream | null, active: boolean) {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!active || !stream?.getAudioTracks().length) return;

    const context = new AudioContext();
    const analyser = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(analyser);
    void context.resume();
    const data = new Uint8Array(analyser.fftSize);

    const timer = window.setInterval(() => {
      analyser.getByteTimeDomainData(data);
      const peak = data.reduce((max, v) => Math.max(max, Math.abs(v - 128)), 0);
      setLevel(Math.min(100, (peak / 64) * 100));
    }, 100);

    return () => {
      window.clearInterval(timer);
      void context.close();
      setLevel(0);
    };
  }, [stream, active]);

  return level;
}