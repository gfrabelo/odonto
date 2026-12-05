const DEFAULT_SITE_URL = "https://www.drgilvansalvadori.com.br";
const configuredUrl = process.env.SITE_URL?.trim() || DEFAULT_SITE_URL;

export const siteUrl = new URL(configuredUrl);

if (siteUrl.protocol !== "https:" || siteUrl.href !== `${siteUrl.origin}/`) {
  throw new Error("SITE_URL deve ser a origem HTTPS do domínio de produção.");
}
