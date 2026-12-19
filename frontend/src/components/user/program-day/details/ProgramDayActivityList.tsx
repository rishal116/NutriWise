import { ListChecks } from "lucide-react";

import type {
  UserProgramDayActivityResponseDTO,
  UserProgramDayDetailsResponseDTO,
} from "@/dtos/user/program-day/user-program-day-details.dto";

import type { ActivityAction } from "./program-day.types";

import ActivityCard from "./ActivityCard";

interface ProgramDayActivityListProps {
  programId: string;
  dayId: string;
  activities: UserProgramDayActivityResponseDTO[];
  tracking: UserProgramDayDetailsResponseDTO["tracking"];
  pendingActivityId: string | null;
  onActivityAction: (
    activity: UserProgramDayActivityResponseDTO,
    action: ActivityAction,
  ) => void;
}

export default function ProgramDayActivityList({
  programId,
  dayId,
  activities,
  tracking,
  pendingActivityId,
  onActivityAction,
}: ProgramDayActivityListProps) {
  const sortedActivities = [...activities].sort(
    (first, second) => first.order - second.order,
  );

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-5 w-1 rounded-full bg-emerald-600" />
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          Activities
        </h2>
      </div>

      {sortedActivities.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 py-16 text-center">
          <ListChecks className="h-6 w-6 text-emerald-600" />
          <h3 className="mt-4 text-sm font-bold text-slate-900">
            No activities for this day
          </h3>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedActivities.map((activity) => (
            <ActivityCard
              key={activity._id}
              programId={programId}
              dayId={dayId}
              activity={activity}
              isDayLocked={!tracking || tracking.isLocked}
              isPending={pendingActivityId === activity._id}
              onAction={(action) => onActivityAction(activity, action)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
