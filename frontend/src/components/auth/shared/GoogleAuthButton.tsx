"use client";

import { Loader2 } from "lucide-react";
import {
  GoogleLogin,
  type CredentialResponse,
} from "@react-oauth/google";

interface GoogleAuthButtonProps {
  loading: boolean;
  disabled?: boolean;
  onSuccess: (response: CredentialResponse) => void;
  onError: () => void;
}

export default function GoogleAuthButton({
  loading,
  disabled = false,
  onSuccess,
  onError,
}: GoogleAuthButtonProps) {
  if (loading) {
    return (
      <div className="flex w-full items-center justify-center gap-2 py-3 text-sm text-gray-500">
        <Loader2 className="h-4 w-4 animate-spin" />
        Signing in with Google...
      </div>
    );
  }

  return (
    <div className={`flex w-full justify-center ${disabled ? "pointer-events-none opacity-50" : ""}`}>
      <GoogleLogin
        onSuccess={onSuccess}
        onError={onError}
        theme="outline"
        size="large"
        width="100%"
      />
    </div>
  );
}