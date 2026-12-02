interface ForgotPasswordLinkProps {
  disabled: boolean;
  onClick: () => void;
}

export default function ForgotPasswordLink({
  disabled,
  onClick,
}: ForgotPasswordLinkProps) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className="text-xs font-semibold text-emerald-600 hover:underline disabled:opacity-50"
      >
        Forgot Password?
      </button>
    </div>
  );
}
