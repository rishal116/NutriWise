const ADMIN_BASE = "/api/admin";

export const ADMIN_WALLET_ROUTES = {
  LIST: `${ADMIN_BASE}/wallets`,
  DETAILS: (walletId: string) => `${ADMIN_BASE}/wallets/${walletId}`,
} as const;
