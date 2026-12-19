import { NutritionistSortBy } from "@/constants/nutritionist/profile/nutri-sort.constants";

export const SORT_OPTIONS: {
  value: NutritionistSortBy;
  label: string;
}[] = [
  { value: "highest_rating", label: "Top Rated" },
  { value: "most_experienced", label: "Most Experienced" },
  { value: "most_reviewed", label: "Most Reviewed" },
  { value: "newest", label: "Newest" },
];
