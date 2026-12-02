import { Loader2, LogIn } from "lucide-react";

interface LoginSubmitButtonProps {
  loading: boolean;
  disabled: boolean;
}

export default function LoginSubmitButton({
  loading,
  disabled,
}: LoginSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-emerald-700 active:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:py-3"
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Signing in...
        </>
      ) : (
        <>
          Sign In
          <LogIn className="h-4 w-4" />
        </>
      )}
    </button>
  );
}
