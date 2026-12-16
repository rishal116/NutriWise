import type { PipelineStage } from "mongoose";

export const buildNutritionistPlanDaySearchMatch = (
  searchText: string,
): PipelineStage.Match => {
  const escapedSearch = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const searchConditions: Record<string, unknown>[] = [
    {
      title: {
        $regex: escapedSearch,
        $options: "i",
      },
    },
    {
      description: {
        $regex: escapedSearch,
        $options: "i",
      },
    },
    {
      "activities.title": {
        $regex: escapedSearch,
        $options: "i",
      },
    },
  ];

  const searchNumber = Number(searchText);

  if (Number.isSafeInteger(searchNumber) && searchNumber > 0) {
    searchConditions.push({
      dayNumber: searchNumber,
    });
  }

  return {
    $match: {
      $or: searchConditions,
    },
  };
};
