import { Loader2, UserPlus } from "lucide-react";

interface SignupSubmitButtonProps {
  loading: boolean;
}

export default function SignupSubmitButton({
  loading,
}: SignupSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full mt-7 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white py-2.5 sm:py-3 rounded-xl font-semibold transition-colors flex justify-center items-center gap-2 shadow-sm shadow-emerald-600/20 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Creating account...
        </>
      ) : (
        <>
          Create Account
          <UserPlus className="w-4 h-4" />
        </>
      )}
    </button>
  );
}
