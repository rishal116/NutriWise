import { AlertCircle, Clock, Stethoscope, type LucideIcon } from "lucide-react";

export type HeaderRole = "user" | "nutritionist";
export type CtaKey = "none" | "pending" | "rejected" | "approved";

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Challenges", href: "/challenges" },
  { name: "Nutritionists", href: "/coaching" },
  { name: "Communities", href: "/communities/groups" },
];

type CtaConfig = {
  icon: LucideIcon;
  title: string;
  pill?: string;
  pillClass?: string;
  pulse?: boolean;
};

export const CTA: Record<Exclude<CtaKey, "approved">, CtaConfig> = {
  none: {
    icon: Stethoscope,
    title: "Become a Nutritionist",
  },
  pending: {
    icon: Clock,
    title: "Application under review",
    pill: "Pending",
    pillClass: "text-amber-600",
    pulse: true,
  },
  rejected: {
    icon: AlertCircle,
    title: "Update your application",
    pill: "Needs changes",
    pillClass: "text-rose-600",
  },
};
