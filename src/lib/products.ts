import { site } from "./site";

export const products = {
  lernado: {
    name: site.name,
    tagline: site.tagline,
    description: site.description,
    href: "/",
    googlePlayHref: "https://play.google.com/store/apps/details?id=com.lernado.vocab",
    packageName: "com.lernado.vocab",
    termsHref: "/terms",
    privacyHref: "/privacy",
    deleteAccountHref: "/delete-account",
  },
} as const;
