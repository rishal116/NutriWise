"use client";

import { useState } from "react";
import Image from "next/image";
import { UserRound } from "lucide-react";

interface UserMeetingAvatarProps {
  src?: string;
  name: string;
}

export default function UserMeetingAvatar({
  src,
  name,
}: UserMeetingAvatarProps) {
  const [broken, setBroken] = useState(false);
  const imageUrl = src?.trim();

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-100 bg-emerald-100/80">
      {imageUrl && !broken ? (
        <Image
          src={imageUrl}
          alt={`${name}'s profile`}
          fill
          sizes="48px"
          unoptimized
          className="object-cover"
          onError={() => setBroken(true)}
        />
      ) : (
        <UserRound
          size={22}
          className="text-emerald-700"
          aria-hidden="true"
        />
      )}
    </div>
  );
}