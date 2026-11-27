const configuredUrl = process.env.SITE_URL?.trim();

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;

if (
  siteUrl &&
  (siteUrl.protocol !== "https:" || siteUrl.href !== `${siteUrl.origin}/`)
) {
  throw new Error("SITE_URL deve ser a origem HTTPS do domínio de produção.");
}
