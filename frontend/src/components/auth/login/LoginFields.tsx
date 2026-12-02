import type { ChangeEvent } from "react";
import { Mail } from "lucide-react";

import PasswordInput from "@/components/auth/shared/PasswordInput";

interface LoginFieldsProps {
  email: string;
  password: string;
  emailError?: string;
  passwordError?: string;
  disabled: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
}

export default function LoginFields({
  email,
  password,
  emailError,
  passwordError,
  disabled,
  onEmailChange,
  onPasswordChange,
}: LoginFieldsProps) {
  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    onEmailChange(event.target.value);
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    onPasswordChange(event.target.value);
  };

  return (
    <>
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Email Address
        </label>

        <div className="relative">
          <Mail
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={disabled}
            placeholder="you@example.com"
            value={email}
            onChange={handleEmailChange}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "email-error" : undefined}
            className={`w-full rounded-xl border bg-gray-50 py-2.5 pl-10 pr-3 text-sm outline-none transition-all focus:bg-white focus:ring-4 focus:ring-emerald-50 sm:py-3 ${
              emailError
                ? "border-red-400"
                : "border-gray-200 focus:border-emerald-500"
            }`}
          />
        </div>

        {emailError && (
          <p id="email-error" className="mt-1.5 text-xs text-red-500">
            {emailError}
          </p>
        )}
      </div>

      <PasswordInput
        name="password"
        label="Password"
        value={password}
        placeholder="Enter your password"
        autoComplete="current-password"
        error={passwordError}
        onChange={handlePasswordChange}
      />
    </>
  );
}
