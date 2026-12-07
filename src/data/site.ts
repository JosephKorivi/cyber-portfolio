// Set NEXT_PUBLIC_SITE_URL to your live address. On Vercel the production domain is used automatically.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl: string | undefined =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined);
