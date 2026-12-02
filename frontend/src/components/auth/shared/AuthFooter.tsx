interface AuthFooterProps {
  message: string;
  actionLabel: string;
  onAction: () => void;
  loading?: boolean;
}

export default function AuthFooter({
  message,
  actionLabel,
  onAction,
  loading = false,
}: AuthFooterProps) {
  return (
    <p className="mt-6 text-center text-sm text-gray-600">
      {message}{" "}
      <button
        type="button"
        onClick={onAction}
        disabled={loading}
        className="inline-flex items-center gap-2 font-semibold text-emerald-600 hover:underline disabled:no-underline"
      >
        {loading && (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
        )}

        {actionLabel}
      </button>
    </p>
  );
}
