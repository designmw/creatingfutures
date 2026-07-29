import { defineMiddleware } from 'astro:middleware';
import { SITE } from 'astrowind:config';

// Canonical-host redirect: www.<domain> 301s to the bare domain configured in
// `site.site` (config.yaml). Other hosts (workers.dev previews, demo zone
// routes) are left alone so staging URLs keep working.
const canonicalHost = new URL(SITE.site).hostname;

export const onRequest = defineMiddleware((context, next) => {
  const url = context.url;
  if (url.hostname === `www.${canonicalHost}`) {
    url.hostname = canonicalHost;
    return context.redirect(url.toString(), 301);
  }
  return next();
});
