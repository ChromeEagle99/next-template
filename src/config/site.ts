export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE_ENV =
  process.env.NEXT_PUBLIC_SITE_ENV ?? "development";

export const IS_PROD = SITE_ENV === "production";
