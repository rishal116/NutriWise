import { Loader2 } from "lucide-react";

interface OtpSubmitButtonProps {
  isOtpComplete: boolean;
  isExpired: boolean;
  isVerifying: boolean;
  onClick: () => void;
}

export default function OtpSubmitButton({
  isOtpComplete,
  isExpired,
  isVerifying,
  onClick,
}: OtpSubmitButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isOtpComplete || isExpired || isVerifying}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
    >
      {isVerifying ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Verifying...
        </>
      ) : (
        "Verify OTP"
      )}
    </button>
  );
}
