const NUTRITIONIST_REVIEW_BASE = "/api/public/nutritionist-reviews";

export const PUBLIC_NUTRITIONIST_REVIEW_ROUTES = {
  LIST: (nutritionistId: string) =>
    `${NUTRITIONIST_REVIEW_BASE}/${nutritionistId}`,
} as const;
