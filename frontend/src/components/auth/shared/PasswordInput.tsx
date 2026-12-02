"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, XCircle } from "lucide-react";

interface PasswordInputProps {
  name: string;
  label: string;
  value: string;
  placeholder: string;
  autoComplete?: string;
  error?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function PasswordInput({
  name,
  label,
  value,
  placeholder,
  autoComplete = "current-password",
  error,
  onChange,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1.5"
      >
        {label}
      </label>

      <div className="relative">
        <Lock
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          id={name}
          type={showPassword ? "text" : "password"}
          name={name}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl bg-gray-50 border ${
            error
              ? "border-red-400"
              : "border-gray-200 focus:border-emerald-500"
          } focus:bg-white focus:ring-4 focus:ring-emerald-50 outline-none transition-all text-sm`}
        />

        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
          <XCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}
