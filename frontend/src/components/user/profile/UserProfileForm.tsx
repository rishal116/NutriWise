"use client";

import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import { Calendar, Loader2, Mail, Phone, Save, User } from "lucide-react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

import { Gender } from "@/enums/user/user.enum";
import { calculateAge } from "@/components/user/profile/profile.utils";

interface UserProfileFormProps {
  fullName: string;
  phone: string;
  birthDate: string;
  gender: string;
  email: string;
  editingForm: boolean;
  saving: boolean;
  phoneError: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onPhoneChange: (phone: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

export default function UserProfileForm({
  fullName,
  phone,
  birthDate,
  gender,
  email,
  editingForm,
  saving,
  phoneError,
  onChange,
  onPhoneChange,
  onSave,
  onCancel,
}: UserProfileFormProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="h-5 w-1 rounded-full bg-emerald-600" />

          <h3 className="text-lg font-bold tracking-tight text-slate-900">
            Personal Information
          </h3>
        </div>

        {editingForm && (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            Editing
          </span>
        )}
      </div>

      <div className="space-y-6 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldInput
            label="Full Name"
            name="fullName"
            value={fullName}
            onChange={onChange}
            disabled={!editingForm}
            icon={<User size={13} className="text-emerald-600" />}
            required
          />

          <PhoneField
            value={phone}
            onChange={onPhoneChange}
            error={phoneError}
            disabled={!editingForm}
          />

          <FieldInput
            label="Birthdate"
            name="birthDate"
            type="date"
            value={birthDate}
            onChange={onChange}
            disabled={!editingForm}
            icon={<Calendar size={13} className="text-emerald-600" />}
          />

          <GenderSelect
            value={gender}
            onChange={onChange}
            disabled={!editingForm}
          />

          <FieldInput
            label="Age"
            value={calculateAge(birthDate)}
            disabled
            icon={<User size={13} className="text-slate-400" />}
          />

          <FieldInput
            label="Email"
            value={email}
            disabled
            icon={<Mail size={13} className="text-slate-400" />}
          />
        </div>

        {editingForm && (
          <div className="flex flex-col items-stretch justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onSave}
              disabled={phoneError || saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
            >
              {saving ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save size={15} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FieldLabel({
  icon,
  children,
  required,
}: {
  icon?: ReactNode;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
      {icon}
      {children}

      {required && <span className="ml-0.5 text-rose-500">*</span>}
    </label>
  );
}

interface FieldInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  error?: boolean;
}

function FieldInput({
  label,
  icon,
  error,
  disabled,
  ...rest
}: FieldInputProps) {
  return (
    <div className="space-y-1.5">
      <FieldLabel icon={icon} required={rest.required}>
        {label}
      </FieldLabel>

      <input
        {...rest}
        disabled={disabled}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 ${
          error
            ? "border-rose-300 focus:ring-rose-100"
            : "border-slate-200 focus:border-emerald-400 focus:ring-emerald-100"
        } ${
          disabled
            ? "cursor-not-allowed bg-slate-50 text-slate-400"
            : "bg-white text-slate-900"
        }`}
      />

      {error && (
        <p className="text-[11px] font-medium text-rose-600">
          Please enter a valid value
        </p>
      )}
    </div>
  );
}

function GenderSelect({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <FieldLabel icon={<User size={13} className="text-emerald-600" />}>
        Gender
      </FieldLabel>

      <select
        name="gender"
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium transition-all focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
          disabled
            ? "cursor-not-allowed bg-slate-50 text-slate-400"
            : "bg-white text-slate-900"
        }`}
      >
        <option value="">Select gender</option>
        <option value={Gender.MALE}>Male</option>
        <option value={Gender.FEMALE}>Female</option>
        <option value={Gender.OTHER}>Other</option>
        <option value={Gender.PREFER_NOT_TO_SAY}>Prefer not to say</option>
      </select>
    </div>
  );
}

function PhoneField({
  value,
  onChange,
  error,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  error: boolean;
  disabled: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <FieldLabel icon={<Phone size={13} className="text-emerald-600" />}>
        Phone Number
      </FieldLabel>

      <div
        className={`rounded-xl border transition-all focus-within:ring-2 ${
          error
            ? "border-rose-300 focus-within:ring-rose-100"
            : "border-slate-200 focus-within:border-emerald-400 focus-within:ring-emerald-100"
        } ${disabled ? "bg-slate-50" : "bg-white"}`}
      >
        <PhoneInput
          international
          defaultCountry="IN"
          value={value}
          onChange={(phone) => onChange(phone || "")}
          disabled={disabled}
          className="nutriwise-phone"
        />
      </div>

      {error && (
        <p className="text-[11px] font-medium text-rose-600">
          Please enter a valid phone number
        </p>
      )}

      <style jsx global>{`
        .nutriwise-phone {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 12px;
          height: 42px;
        }

        .nutriwise-phone .PhoneInputCountrySelect {
          background: transparent;
          border: none;
          outline: none;
          font-size: 13px;
          color: ${disabled ? "#94a3b8" : "#334155"};
          cursor: ${disabled ? "not-allowed" : "pointer"};
        }

        .nutriwise-phone .PhoneInputInput {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          font-weight: 500;
          color: ${disabled ? "#94a3b8" : "#0f172a"};
          cursor: ${disabled ? "not-allowed" : "text"};
        }

        .nutriwise-phone .PhoneInputInput::placeholder {
          color: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
