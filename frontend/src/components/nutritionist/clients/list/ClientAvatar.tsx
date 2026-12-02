
import Image from "next/image";

import type { ClientListItemDTO } from "@/dtos/nutritionist/client/client-response.dto";

interface ClientAvatarProps {
  client: Pick<ClientListItemDTO, "fullName" | "profileImage">;
  size?: "sm" | "md" | "lg";
}

const SIZE_STYLES = {
  sm: "size-10 text-sm",
  md: "size-12 text-base",
  lg: "size-14 text-lg",
} as const;

export default function ClientAvatar({
  client,
  size = "md",
}: ClientAvatarProps) {
  const sizeClass = SIZE_STYLES[size];
  const initial = client.fullName.trim().charAt(0).toUpperCase() || "?";

  const avatarClass = `flex shrink-0 items-center justify-center overflow-hidden rounded-2xl ${sizeClass}`;

  if (client.profileImage) {
    return (
      <div
        className={`${avatarClass} bg-emerald-50`}
        aria-label={`${client.fullName}'s profile`}
      >
        <Image
          src={client.profileImage}
          alt={`${client.fullName}'s profile`}
          width={56}
          height={56}
          sizes="56px"
          className="size-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${client.fullName}'s avatar`}
      className={`${avatarClass} bg-gradient-to-br from-emerald-100 to-teal-100 font-bold text-emerald-800`}
    >
      {initial}
    </div>
  );
}
