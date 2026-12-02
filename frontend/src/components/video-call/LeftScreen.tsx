"use client";

import { ArrowLeft, PhoneOff, RotateCcw } from "lucide-react";

interface LeftScreenProps {
  onRejoin: () => void;
  onBack: () => void;
}

const buttonBase =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2";

const LeftScreen = ({ onRejoin, onBack }: LeftScreenProps) => (
  <div className="flex h-full w-full overflow-y-auto bg-gradient-to-b from-emerald-50 to-white p-4">
    <div className="m-auto w-full max-w-sm rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-sm sm:p-8">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
        <PhoneOff size={24} aria-hidden />
      </div>

      <h1 className="mt-5 text-xl font-semibold text-slate-800">
        You left the call
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Left by mistake? You can try rejoining.
      </p>

      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className={`${buttonBase} flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50`}
        >
          <ArrowLeft size={16} aria-hidden />
          Go back
        </button>
        <button
          type="button"
          onClick={onRejoin}
          className={`${buttonBase} flex-1 bg-emerald-600 text-white hover:bg-emerald-700`}
        >
          <RotateCcw size={16} aria-hidden />
          Rejoin
        </button>
      </div>
    </div>
  </div>
);

export default LeftScreen;