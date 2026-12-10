"use client";

import Image from "next/image";
import {
  Calendar,
  Camera,
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

import { GetUserProfileDto } from "@/dtos/user/profile/get-user-profile.dto";
import { calculateAge } from "@/components/user/profile/profile.utils";

interface UserProfileCardProps {
  user: GetUserProfileDto;
  editingForm: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onChangeImage: () => void;
}

export default function UserProfileCard({
  user,
  editingForm,
  onEdit,
  onCancel,
  onChangeImage,
}: UserProfileCardProps) {
  return (
    <div className="space-y-4 lg:col-span-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="relative mx-auto mb-5 h-28 w-28 sm:h-32 sm:w-32">
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-md ring-1 ring-slate-200">
            <Image
              src={user.profileImage || "/images/images.jpg"}
              alt={user.fullName}
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>

          <button
            type="button"
            onClick={onChangeImage}
            className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md transition-colors hover:bg-emerald-700"
            aria-label="Change profile picture"
          >
            <Camera size={15} />
          </button>
        </div>

        <div className="mb-5 text-center">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            {user.fullName}
          </h2>

          <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            <ShieldCheck size={12} />
            Verified Account
          </span>
        </div>

        <div className="space-y-2.5 border-t border-slate-100 pt-4">
          <InfoRow
            icon={<Mail size={13} className="text-emerald-600" />}
            label="Email"
            value={user.email}
          />

          {user.phone && (
            <InfoRow
              icon={<Phone size={13} className="text-emerald-600" />}
              label="Phone"
              value={user.phone}
            />
          )}

          {user.birthDate && (
            <InfoRow
              icon={<Calendar size={13} className="text-emerald-600" />}
              label="Age"
              value={calculateAge(user.birthDate)}
            />
          )}
        </div>
      </div>

      {!editingForm ? (
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
        >
          <Pencil size={14} />
          Edit Profile
        </button>
      ) : (
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-3 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-200"
        >
          <X size={14} />
          Cancel Edit
        </button>
      )}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3">
      <div className="flex-shrink-0 rounded-lg bg-emerald-50 p-1.5">{icon}</div>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="truncate text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
