// Guest post submissions are sent to the Cloudflare Worker (workers/decap-oauth in
// the site-template repo), which opens a pull request for Michelle to approve.
export const submissions = {
  enabled: true,
  endpoint: 'https://decap-oauth.stoicpeak.workers.dev/submit',
  turnstileSiteKey: 'TURNSTILE_SITE_KEY_FOR_PEAKEVERYDAYFITNESS',
};
