const ADMIN_BASE = "/api/admin";

export const ADMIN_PAYMENT_ROUTES = {
  LIST: `${ADMIN_BASE}/payments`,
  STATISTICS: `${ADMIN_BASE}/payments/statistics`,
  DETAILS: (paymentId: string) => `${ADMIN_BASE}/payments/${paymentId}`,
} as const;