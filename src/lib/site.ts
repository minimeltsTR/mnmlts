import { CONTACT, SOCIAL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { BASE_PATH, imagePath } from "@/lib/basePath";

// Not: production domain'iniz farklıysa burayı güncelleyin.
export const SITE_URL = "https://minimelts.com.tr";

export const SITE = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  ogImage: imagePath("/images/hero.webp"),
  logo: imagePath("/images/logo.webp"),
  contact: CONTACT,
  social: SOCIAL,
} as const;

