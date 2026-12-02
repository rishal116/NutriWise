import type { ClipboardEvent, KeyboardEvent, RefObject } from "react";

interface OtpCodeInputProps {
  otp: string[];
  otpError: string;
  isVerifying: boolean;
  inputRefs: RefObject<(HTMLInputElement | null)[]>;
  onChange: (index: number, value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>, index: number) => void;
  onPaste: (event: ClipboardEvent<HTMLDivElement>) => void;
}

export default function OtpCodeInput({
  otp,
  otpError,
  isVerifying,
  inputRefs,
  onChange,
  onKeyDown,
  onPaste,
}: OtpCodeInputProps) {
  return (
    <div className="mb-6">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-gray-400">
        Enter verification code
      </p>

      <div className="flex justify-center gap-2 sm:gap-3" onPaste={onPaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            disabled={isVerifying}
            aria-label={`Verification code digit ${index + 1}`}
            aria-invalid={Boolean(otpError)}
            onChange={(event) => onChange(index, event.target.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`h-14 w-12 rounded-xl border text-center text-xl font-bold transition-all focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-50 disabled:opacity-60 sm:h-16 sm:w-14 sm:text-2xl ${
              otpError
                ? "border-red-400 bg-red-50 text-red-600"
                : digit
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-gray-200 bg-gray-50 text-gray-900"
            }`}
          />
        ))}
      </div>

      {otpError && (
        <p role="alert" className="mt-2.5 text-center text-xs text-red-500">
          {otpError}
        </p>
      )}
    </div>
  );
}
