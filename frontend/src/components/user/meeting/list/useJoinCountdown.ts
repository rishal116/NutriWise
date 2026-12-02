"use client";

import { useEffect, useState } from "react";

import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";
import { EARLY_JOIN_MS } from "./meeting-list.utils";

interface JoinCountdown {
  label: string;
  canJoin: boolean;
}

export function useJoinCountdown(
  scheduledAt: string,
  status: MeetingStatus,
): JoinCountdown {
  const [now, setNow] = useState(() => Date.now());

  const target = new Date(scheduledAt).getTime();
  const diff = target - now;

  const fastTick =
    status === MeetingStatus.SCHEDULED &&
    diff > 0 &&
    diff < 60 * 60 * 1000;

  useEffect(() => {
    const interval = window.setInterval(
      () => setNow(Date.now()),
      fastTick ? 1000 : 30_000,
    );

    return () => window.clearInterval(interval);
  }, [fastTick]);

  if (status === MeetingStatus.ONGOING) {
    return { label: "Join Live", canJoin: true };
  }

  if (status !== MeetingStatus.SCHEDULED) {
    return { label: "", canJoin: false };
  }

  if (Number.isNaN(target)) {
    return { label: "", canJoin: false };
  }

  if (diff <= 0) {
    return { label: "Join Session", canJoin: true };
  }

  const canJoin = diff <= EARLY_JOIN_MS;

  if (diff < 60_000) {
    return {
      label: `${Math.ceil(diff / 1000)}s`,
      canJoin,
    };
  }

  if (diff < 3_600_000) {
    const minutes = Math.floor(diff / 60_000);
    const seconds = Math.floor((diff % 60_000) / 1000);

    return {
      label: `${minutes}m ${seconds}s`,
      canJoin,
    };
  }

  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);

  return {
    label: `${hours}h ${minutes}m`,
    canJoin,
  };
}