
"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";

import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";

import MeetingDetailsCard from "./MeetingDetailsCard";
import { getClientInitial } from "./meeting-details.utils";

interface MeetingClientCardProps {
  meeting: MeetingDetailsResponseDTO;
}

export default function MeetingClientCard({
  meeting,
}: MeetingClientCardProps) {
  const [imageBroken, setImageBroken] = useState(false);

  const clientName = meeting.user.fullName.trim() || "Unknown client";
  const clientEmail = meeting.user.email.trim();
  const profileImage = meeting.user.profileImage?.trim() || "";
  const showImage = Boolean(profileImage) && !imageBroken;

  return (
    <MeetingDetailsCard
      title="Client"
      subtitle="Consultation participant"
      icon={<Mail size={19} />}
      iconClass="bg-violet-50 text-violet-700"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-emerald-100 text-base font-bold text-emerald-800">
          {showImage ? (
            <Image
              src={profileImage}
              alt={`${clientName}'s profile`}
              fill
              sizes="48px"
              className="object-cover"
              onError={() => setImageBroken(true)}
            />
          ) : (
            getClientInitial(clientName)
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-900">
            {clientName}
          </p>

          {clientEmail ? (
            <a
              href={`mailto:${clientEmail}`}
              className="block truncate text-xs text-slate-500 hover:text-emerald-700"
            >
              {clientEmail}
            </a>
          ) : (
            <p className="truncate text-xs text-slate-400">
              No email provided
            </p>
          )}
        </div>
      </div>
    </MeetingDetailsCard>
  );
}
