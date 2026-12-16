import { ApplicationStatus } from "@/constants/nutritionist/profile/application.constants";

export type SortBy = "newest" | "oldest";
export type StatusFilter = "all" | ApplicationStatus;

export const PAGE_SIZE = 10;

export const STATUS_FILTERS: {
  value: StatusFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export const STATUS_STYLES: Record<ApplicationStatus, string> = {
  pending: "bg-admin-warning/15 text-admin-warning",
  approved: "bg-admin-pastel-green text-admin-success",
  rejected: "bg-admin-danger-soft text-admin-danger",
};

export function formatDate(value: string | Date): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
