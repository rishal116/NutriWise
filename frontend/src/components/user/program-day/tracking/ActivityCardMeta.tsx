
import { Clock } from "lucide-react";

import type { UserProgramDayActivityResponseDTO } from "@/dtos/user/program-day/user-program-day-details.dto";

interface ActivityCardMetaProps {
  activity: UserProgramDayActivityResponseDTO;
}

export default function ActivityCardMeta({
  activity,
}: ActivityCardMetaProps) {
  return (
    <>
      {activity.instructions && (
        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs font-medium text-slate-600">
          {activity.instructions}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
        {activity.scheduledTime && (
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {activity.scheduledTime}
          </span>
        )}

        {activity.targetValue !== undefined && (
          <span>
            Target: {activity.targetValue} {activity.unit ?? ""}
          </span>
        )}

        {activity.estimatedDurationMinutes !== undefined && (
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Est. {activity.estimatedDurationMinutes} min
          </span>
        )}
      </div>
    </>
  );
}
