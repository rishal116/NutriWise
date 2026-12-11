import {
  Activity,
  Apple,
  BedDouble,
  Droplets,
  HeartPulse,
  Ruler,
  Scale,
  Utensils,
  Weight,
} from "lucide-react";

import type { ClientHealthDetailsDTO } from "@/dtos/nutritionist/client/client-health-details.dto";

interface ClientHealthCardProps {
  health: ClientHealthDetailsDTO;
}

function displayText(value?: string | number | null): string {
  if (value == null || value === "") return "Not provided";

  if (typeof value === "string" && !value.trim()) {
    return "Not provided";
  }

  return String(value);
}

function displayMeasurement(value: number | undefined, unit: string): string {
  if (value == null || !Number.isFinite(value) || value <= 0) {
    return "Not provided";
  }

  return `${value} ${unit}`;
}

function HealthMetric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function HealthList({ label, values }: { label: string; values?: string[] }) {
  const items = (values ?? []).filter(
    (value) =>
      value.trim() !== "" &&
      value.trim().toLowerCase() !== "nothing" &&
      value.trim().toLowerCase() !== "none",
  );

  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      {items.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="rounded-lg border border-emerald-100 bg-white px-2.5 py-1 text-xs font-medium text-emerald-800"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-1 text-sm font-semibold text-slate-500">
          Not provided
        </p>
      )}
    </div>
  );
}

export default function ClientHealthCard({ health }: ClientHealthCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-bold text-slate-900">Health overview</h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Health information submitted by the client for their program. Confirm
          details with them when needed.
        </p>
      </div>

      <div className="space-y-5">
        {/* Basic health information */}
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Physical information
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <HealthMetric
              icon={<Ruler size={17} aria-hidden="true" />}
              label="Height"
              value={displayMeasurement(health.heightCm, "cm")}
            />

            <HealthMetric
              icon={<Scale size={17} aria-hidden="true" />}
              label="Current weight"
              value={displayMeasurement(health.weightKg, "kg")}
            />

            <HealthMetric
              icon={<Activity size={17} aria-hidden="true" />}
              label="Activity level"
              value={displayText(health.activityLevel)}
            />

            <HealthMetric
              icon={<Apple size={17} aria-hidden="true" />}
              label="Diet type"
              value={displayText(health.dietType)}
            />

            <HealthMetric
              icon={<Weight size={17} aria-hidden="true" />}
              label="Target weight"
              value={displayMeasurement(health.targetWeightKg, "kg")}
            />
          </div>
        </div>

        {/* Daily habits */}
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Daily habits
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <HealthMetric
              icon={<Utensils size={17} aria-hidden="true" />}
              label="Meals per day"
              value={displayText(health.mealsPerDay)}
            />

            <HealthMetric
              icon={<Droplets size={17} aria-hidden="true" />}
              label="Daily water intake"
              value={displayMeasurement(
                health.dailyWaterIntakeLiters,
                "liters",
              )}
            />

            <HealthMetric
              icon={<BedDouble size={17} aria-hidden="true" />}
              label="Average sleep"
              value={
                health.averageSleepHours == null
                  ? "Not provided"
                  : `${health.averageSleepHours} hours`
              }
            />
          </div>
        </div>

        {/* Dietary and medical information */}
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Medical and dietary information
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <HealthList
              label="Medical conditions"
              values={health.medicalConditions}
            />

            <HealthList label="Allergies" values={health.allergies} />

            <HealthList
              label="Dietary restrictions"
              values={health.dietaryRestrictions}
            />

            <HealthList
              label="Food preferences"
              values={health.foodPreferences}
            />

            <HealthList label="Disliked foods" values={health.dislikedFoods} />
          </div>
        </div>

        {/* Additional notes */}
        {health.additionalNotes?.trim() && (
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2">
              <HeartPulse
                size={16}
                className="text-emerald-700"
                aria-hidden="true"
              />

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Additional notes
              </h3>
            </div>

            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
              {health.additionalNotes}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
