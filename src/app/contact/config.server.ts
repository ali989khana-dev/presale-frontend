// Keep the existing Vercel variable spellings as aliases.
export function contactConfig() {
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
    process.env.TURNSTILE_sute?.trim();
  const secret =
    process.env.TURNSTILE_SECRET_KEY?.trim() ||
    process.env.tirnstile_key_re?.trim();
  const key =
    process.env.RESEND_API_KEY?.trim() || process.env.resend_key?.trim();

  return { siteKey, secret, key, ready: Boolean(siteKey && secret && key) };
}
