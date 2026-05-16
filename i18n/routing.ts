import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hi-in", "id-id", "de-de", "it-it"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type AppLocale = (typeof routing.locales)[number];
