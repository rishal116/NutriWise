const SUBSCRIPTION_BASE = "/api/public/subscriptions";

export const PUBLIC_SUBSCRIPTION_ROUTES = {
  LIST: `${SUBSCRIPTION_BASE}/plans`,
  DETAILS: (slug: string) => `${SUBSCRIPTION_BASE}/plans/${slug}`,
} as const;