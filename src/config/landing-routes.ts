export const LANDING_URLS = {
  brandDevelopment: "/brand-development-agency",
  brandDevelopmentBookNow: "/brand-development-dubai-and-abudhabi-book-now",
  websiteDevelopment: "/website-development-agency",
  socialMediaMarketing: "/social-media-marketing-agency",
  socialMediaLegacyDubai: "/social-media-agency-dubai",
} as const;

export const BRAND_LANDING_PATHS: readonly string[] = [
  LANDING_URLS.brandDevelopment,
  LANDING_URLS.brandDevelopmentBookNow,
];

export const CODE_LANDING_PATHS: readonly string[] = [
  LANDING_URLS.websiteDevelopment,
  LANDING_URLS.socialMediaMarketing,
  LANDING_URLS.socialMediaLegacyDubai,
];

export function isBrandLandingPath(pathname: string): boolean {
  return BRAND_LANDING_PATHS.includes(pathname);
}

export function isCodeLandingPath(pathname: string): boolean {
  return CODE_LANDING_PATHS.includes(pathname);
}

export function isAnyLandingPath(pathname: string): boolean {
  return isBrandLandingPath(pathname) || isCodeLandingPath(pathname);
}
