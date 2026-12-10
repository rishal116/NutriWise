"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { UserX } from "lucide-react";
import { isValidPhoneNumber } from "libphonenumber-js";

import ProfileImageUploader from "@/components/common/ProfileImageUploader";
import Toast from "@/components/common/Toast";

import UserProfileCard from "./UserProfileCard";
import UserProfileForm from "./UserProfileForm";
import UserProfileSkeleton from "./UserProfileSkeleton";
import {
  EMPTY_FORM,
  toFormState,
} from "@/components/user/profile/profile.utils";

import { userProfileService } from "@/services/user/userProfile.service";

import { GetUserProfileDto } from "@/dtos/user/profile/get-user-profile.dto";
import { UpdateUserProfileDto } from "@/dtos/user/profile/update-user-profile.dto";

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function UserProfileClient() {
  const [user, setUser] = useState<GetUserProfileDto | null>(null);
  const [form, setForm] = useState<UpdateUserProfileDto>(EMPTY_FORM);

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [saving, setSaving] = useState(false);
  const [editingForm, setEditingForm] = useState(false);
  const [showImageCropper, setShowImageCropper] = useState(false);

  const [toast, setToast] = useState<ToastState | null>(null);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const profile = await userProfileService.getProfile();

      setUser(profile);
      setForm(toFormState(profile));
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const phoneError = !!form.phone && !isValidPhoneNumber(form.phone);

  const handleSaveForm = async () => {
    if (phoneError || saving) return;

    setSaving(true);

    try {
      const updatedProfile = await userProfileService.updateProfile(form);

      setUser(updatedProfile);
      setForm(toFormState(updatedProfile));
      setEditingForm(false);

      setToast({
        message: "Profile updated successfully!",
        type: "success",
      });
    } catch (error) {
      console.error("Failed to update user profile:", error);

      setToast({
        message: "Failed to update profile.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      setForm(toFormState(user));
    }

    setEditingForm(false);
  };

  const handleImageUploadSuccess = (newUrl: string) => {
    setUser((previous) =>
      previous ? { ...previous, profileImage: newUrl } : previous,
    );

    setToast({
      message: "Image updated successfully!",
      type: "success",
    });
  };

  if (isLoading) {
    return <UserProfileSkeleton />;
  }

  if (isError || !user) {
    return (
      <main className="mx-auto max-w-6xl p-6">
        <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/40 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100">
            <UserX className="h-6 w-6 text-rose-700" />
          </div>

          <h2 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
            Couldn&apos;t load your profile
          </h2>

          <p className="mt-1 text-xs font-medium text-slate-500">
            Something went wrong. Please try again.
          </p>

          <button
            type="button"
            onClick={() => void fetchProfile()}
            className="mt-5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center gap-2">
        <span className="h-6 w-1 rounded-full bg-emerald-600" />

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          My Profile
        </h1>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <UserProfileCard
          user={user}
          editingForm={editingForm}
          onEdit={() => setEditingForm(true)}
          onCancel={handleCancelEdit}
          onChangeImage={() => setShowImageCropper(true)}
        />

        <UserProfileForm
          fullName={form.fullName ?? ""}
          phone={form.phone ?? ""}
          birthDate={form.birthDate ?? ""}
          gender={form.gender ?? ""}
          email={user.email}
          editingForm={editingForm}
          saving={saving}
          phoneError={phoneError}
          onChange={handleChange}
          onPhoneChange={(phone) =>
            setForm((previous) => ({ ...previous, phone }))
          }
          onSave={() => void handleSaveForm()}
          onCancel={handleCancelEdit}
        />
      </div>

      {showImageCropper && (
        <ProfileImageUploader
          onClose={() => setShowImageCropper(false)}
          uploadImage={userProfileService.uploadProfileImage}
          onUploadSuccess={handleImageUploadSuccess}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </main>
  );
}
