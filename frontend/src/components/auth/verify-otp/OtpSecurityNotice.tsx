import { Shield } from "lucide-react";

export default function OtpSecurityNotice() {
  return (
    <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 p-3.5">
      <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />

      <p className="text-xs leading-relaxed text-emerald-700">
        For your security, this code will expire in 1 minute. Never share this
        code with anyone.
      </p>
    </div>
  );
}
