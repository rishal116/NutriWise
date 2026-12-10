import type {
  PublicResourceCategory,
  PublicResourceSortBy,
  PublicResourceType,
} from "@/dtos/public/resource/public-resource-list-query.dto";

export const RESOURCE_TYPES: {
  value: PublicResourceType | "";
  label: string;
}[] = [
  { value: "", label: "All Types" },
  { value: "article", label: "Articles" },
  { value: "pdf", label: "PDFs" },
  { value: "video", label: "Videos" },
  { value: "infographic", label: "Infographics" },
];

export const RESOURCE_CATEGORIES: {
  value: PublicResourceCategory | "";
  label: string;
}[] = [
  { value: "", label: "All Categories" },
  { value: "nutrition", label: "Nutrition" },
  { value: "fitness", label: "Fitness" },
  { value: "wellness", label: "Wellness" },
  { value: "recipes", label: "Recipes" },
];

export const RESOURCE_SORT_OPTIONS: {
  value: PublicResourceSortBy;
  label: string;
}[] = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "most_viewed", label: "Most Viewed" },
  { value: "title_asc", label: "Title A-Z" },
  { value: "title_desc", label: "Title Z-A" },
];

export const SEARCH_DEBOUNCE_MS = 400;
export const PAGE_LIMIT = 12;
