
import { Layers3 } from "lucide-react";

export default function ClientProgramsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
      <span className="mb-3 flex size-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Layers3 size={22} aria-hidden="true" />
      </span>

      <h3 className="text-sm font-semibold text-slate-800">
        No programs assigned yet
      </h3>

      <p className="mt-1 max-w-sm text-sm text-slate-500">
        This client does not have any nutrition programs to display.
      </p>
    </div>
  );
}
