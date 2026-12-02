interface AvatarProps {
  name?: string;
  email?: string;
  size?: string;
}

export default function Avatar({
  name,
  email,
  size = "w-9 h-9",
}: AvatarProps) {
  const initial = (name || email || "U")[0].toUpperCase();

  return (
    <span
      className={`${size} flex shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white`}
    >
      {initial}
    </span>
  );
}