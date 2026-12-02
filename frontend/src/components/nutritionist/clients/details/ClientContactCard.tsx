
import { CalendarDays, Mail, Phone, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import type { ClientDetailsResponseDTO } from "@/dtos/nutritionist/client/client-response.dto";

interface ClientContactCardProps {
  client: ClientDetailsResponseDTO;
}

interface ContactItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function formatDate(value?: string): string {
  if (!value) return "Not provided";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ContactItem({ icon, label, value }: ContactItemProps) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition-colors hover:bg-slate-50">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm">
        {icon}
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="mt-1.5 break-words text-sm font-semibold text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function ClientContactCard({
  client,
}: ClientContactCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          Contact information
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Personal details available for this client.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ContactItem
          icon={<Mail size={18} aria-hidden="true" />}
          label="Email address"
          value={client.email?.trim() || "Not provided"}
        />

        <ContactItem
          icon={<Phone size={18} aria-hidden="true" />}
          label="Phone number"
          value={client.phone?.trim() || "Not provided"}
        />

        <ContactItem
          icon={<UserRound size={18} aria-hidden="true" />}
          label="Gender"
          value={client.gender?.trim() || "Not provided"}
        />

        <ContactItem
          icon={<CalendarDays size={18} aria-hidden="true" />}
          label="Date of birth"
          value={formatDate(client.birthDate)}
        />
      </div>
    </section>
  );
}
