export const CREATION_METHODS = ["manual", "ai"] as const;

export type CreationMethod = (typeof CREATION_METHODS)[number];