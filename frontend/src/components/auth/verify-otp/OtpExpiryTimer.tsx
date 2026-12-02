import { Clock } from "lucide-react";

interface OtpExpiryTimerProps {
  timer: number;
}

export default function OtpExpiryTimer({ timer }: OtpExpiryTimerProps) {
  const minutes = Math.floor(timer / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (timer % 60).toString().padStart(2, "0");

  const isExpired = timer <= 0;
  const progress = Math.max(0, (timer / 60) * 100);

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-emerald-400" />
          <span>
            {isExpired
              ? "Code expired"
              : `Code expires in ${minutes}:${seconds}`}
          </span>
        </div>

        <span
          className={`font-semibold tabular-nums ${
            timer > 20 ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {timer}s
        </span>
      </div>

      <div
        className="h-1.5 overflow-hidden rounded-full bg-gray-100"
        role="progressbar"
        aria-label="OTP expiration time"
        aria-valuemin={0}
        aria-valuemax={60}
        aria-valuenow={timer}
      >
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${
            timer > 20 ? "bg-emerald-500" : "bg-red-400"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
