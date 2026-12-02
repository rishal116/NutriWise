import { Mail, User, XCircle } from "lucide-react";

import type { SignupRequest } from "@/dtos/auth/auth-request.dto";
import PasswordInput from "@/components/auth/shared/PasswordInput";

interface SignupFieldsProps {
  formData: SignupRequest;
  errors: Record<string, string>;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SignupFields({
  formData,
  errors,
  onChange,
}: SignupFieldsProps) {
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Full Name
        </label>

        <div className="relative">
          <User
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            id="fullName"
            type="text"
            name="fullName"
            autoComplete="name"
            value={formData.fullName}
            onChange={onChange}
            placeholder="Enter your full name"
            className={`w-full pl-10 pr-3 py-2.5 sm:py-3 rounded-xl bg-gray-50 border ${
              errors.fullName
                ? "border-red-400"
                : "border-gray-200 focus:border-emerald-500"
            } focus:bg-white focus:ring-4 focus:ring-emerald-50 outline-none transition-all text-sm`}
          />
        </div>

        {errors.fullName && (
          <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
            <XCircle size={12} />
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Email
        </label>

        <div className="relative">
          <Mail
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={onChange}
            placeholder="you@example.com"
            className={`w-full pl-10 pr-3 py-2.5 sm:py-3 rounded-xl bg-gray-50 border ${
              errors.email
                ? "border-red-400"
                : "border-gray-200 focus:border-emerald-500"
            } focus:bg-white focus:ring-4 focus:ring-emerald-50 outline-none transition-all text-sm`}
          />
        </div>

        {errors.email && (
          <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
            <XCircle size={12} />
            {errors.email}
          </p>
        )}
      </div>

      <PasswordInput
        name="password"
        label="Password"
        value={formData.password}
        placeholder="Create a strong password"
        autoComplete="new-password"
        error={errors.password}
        onChange={onChange}
      />

      <PasswordInput
        name="confirmPassword"
        label="Confirm Password"
        value={formData.confirmPassword}
        placeholder="Confirm your password"
        autoComplete="new-password"
        error={errors.confirmPassword}
        onChange={onChange}
      />
    </div>
  );
}
