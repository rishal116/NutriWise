import { Loader2, RotateCw } from "lucide-react";

interface OtpResendButtonProps {
  canResend: boolean;
  isResending: boolean;
  onResend: () => void;
}

export default function OtpResendButton({
  canResend,
  isResending,
  onResend,
}: OtpResendButtonProps) {
  const isDisabled = !canResend || isResending;

  return (
    <div className="mt-5 text-center">
      <p className="mb-2 text-sm text-gray-500">
        Didn&apos;t receive the code?
      </p>

      <button
        type="button"
        onClick={onResend}
        disabled={isDisabled}
        className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
          isDisabled
            ? "cursor-not-allowed text-gray-300"
            : "cursor-pointer text-emerald-600 hover:text-emerald-700"
        }`}
      >
        {isResending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RotateCw
            className={`h-4 w-4 ${
              canResend ? "text-emerald-500" : "text-gray-300"
            }`}
          />
        )}

        {isResending ? "Resending..." : "Resend Code"}
      </button>
    </div>
  );
}
