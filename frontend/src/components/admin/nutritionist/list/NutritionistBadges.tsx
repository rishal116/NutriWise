import { Star } from "lucide-react";

import {
  COACH_LEVEL_LABELS,
  COACH_LEVEL_STYLES,
} from "./nutritionist-table.types";
import { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";

export function CoachLevelBadge({ level }: { level: CoachLevel }) {
  return (
    <span
      className={`rounded-md px-2 py-1 text-xs font-bold uppercase tracking-tight ${COACH_LEVEL_STYLES[level]}`}
    >
      {COACH_LEVEL_LABELS[level]}
    </span>
  );
}

export function RatingDisplay({
  rating,
  totalReviews,
}: {
  rating: number;
  totalReviews: number;
}) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-admin-text">
      <Star size={13} className="fill-admin-warning text-admin-warning" />
      {rating.toFixed(1)}
      <span className="font-medium text-admin-muted">({totalReviews})</span>
    </span>
  );
}
