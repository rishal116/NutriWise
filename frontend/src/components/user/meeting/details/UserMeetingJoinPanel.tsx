import {
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Video,
  XCircle,
} from "lucide-react";

import type { JoinState } from "./user-meeting-details.utils";
import { formatCountdown } from "./user-meeting-details.utils";

interface UserMeetingJoinPanelProps {
  joinState: JoinState;
  joining: boolean;
  onJoin: () => void;
}

export default function UserMeetingJoinPanel({
  joinState,
  joining,
  onJoin,
}: UserMeetingJoinPanelProps) {
  const glass =
    "flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm font-semibold text-emerald-50";

  switch (joinState.kind) {
    case "joinable":
      return (
        <button
          type="button"
          onClick={onJoin}
          disabled={joining}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-4 text-sm font-bold text-emerald-900 shadow-sm transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {joining ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Video size={18} />
          )}
          {joining ? "Opening meeting..." : "Join video meeting"}
        </button>
      );

    case "too-early":
      return (
        <div className={glass} role="status">
          <Clock size={16} aria-hidden="true" />
          Join opens in {formatCountdown(joinState.msUntilOpen)}
        </div>
      );

    case "ended":
      return (
        <div className={glass}>
          <CheckCircle2 size={16} aria-hidden="true" />
          This meeting has ended
        </div>
      );

    case "cancelled":
      return (
        <div className={glass}>
          <XCircle size={16} aria-hidden="true" />
          This meeting was cancelled
        </div>
      );

    default:
      return (
        <div className={glass}>
          <AlertCircle size={16} aria-hidden="true" />
          The meeting room is not available yet
        </div>
      );
  }
}