const USER_BASE = "/api/users";
const USER_PROGRAM_RECOVERY_BASE = `${USER_BASE}/program-recovery`;

export const PROGRAM_RECOVERY_ROUTES = {
  CHECKOUT: `${USER_PROGRAM_RECOVERY_BASE}/checkout`,
} as const;
