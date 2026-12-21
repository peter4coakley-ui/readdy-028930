const ENV_SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();

const FALLBACK_SITE_URL = 'https://mainhillslandscaping.com';

/**
 * Real site origin. Prefers the domain configured in VITE_SITE_URL and falls
 * back to the canonical domain already used across the site.
 */
export const SITE_URL: string =
  ENV_SITE_URL && /^https?:\/\//i.test(ENV_SITE_URL)
    ? ENV_SITE_URL.replace(/\/+$/, '')
    : FALLBACK_SITE_URL;

export const SITE_NAME = 'Mainhills Landscaping LLC';

export const DEFAULT_OG_IMAGE =
  'https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/76fb249f8a75d5c4449b816a95a45a64.jpeg?ogv=l1qo1q';

export const LOGO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp';