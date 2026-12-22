---
name: ovela-boutique-shopify
description: "OVELA Underwear Shopify store state — domain, live theme, products, bundle, brand colours and logo rules"
metadata:
  node_type: memory
  type: project
  originSessionId: 20957f77-c9c2-4f2a-acc9-064a29f3df45
  modified: 2026-12-22T19:32:11.210Z
---

OVELA Underwear (culottes menstruelles), theme source in `shopify/moonly-v3` (folder name kept for the local preview), import ZIP `shopify/ovela-theme.zip`.

- Store: civj1q-u0.myshopify.com, redirects to ovelaunderwear.myshopify.com. Live theme "OVELA" id 211859374420 (pushed from moonly-v3 on 2026-12-22). Local preview: `shopify theme dev --port 9517`.
- 9 products ACTIVE on Online Store since 2026-12-22, 100 units per size/colour (user's minimum). Le Trio Seconde Peau is a Shopify bundle: each size = 3 × La Seconde Peau same size, stock derived (≈33 lots). Linking the bundle reset the trio price to 83,70 € — it had to be set back to 64,90 €; check after any bundle edit.
- Brand (user's DA): prune #2D1728 (logo, text, accents), ivory #F7F1E8 (background); OVELA in Cormorant Garamond 600 / 0.08em, UNDERWEAR in Montserrat 500 / 0.30em. Logo file `assets/ovela-logo.png` (transparent, used as a CSS mask so it follows text colour).
- User does NOT have rights/use for the illustration photos (moonly-*.jpg, ovela-bouillotte/maillot jpgs): they show only on `?view=demo-*` / `?view=apercu` preview templates; the real store shows the logo placeholder instead. User's own infographics are fine; renamed for SEO to assets/culotte-menstruelle-vs-serviette-tampon-comparatif-ovela.jpg, culotte-menstruelle-entretien-lavage-ovela.jpg, culotte-menstruelle-3-couches-anti-fuite-ovela.jpg. User requires them at gallery positions 3-4-5 on every culotte menstruelle (tag culotte-menstruelle) and maillot product (main-product.liquid inserts them after the first 2 photos).

**Why:** avoids republishing unlicensed visuals and breaking the trio price/stock.
**How to apply:** before theme or catalogue changes, keep these rules; Admin API needs `write_inventory`/`write_publications` scopes via `shopify store auth`.

## SEO (done 2026-12-22)
- GitHub repo (private): https://github.com/TorDav85/ovelaunderwear, local clone C:\Users\nicov\Documents\aicompany\ovelaunderwear (theme/ = copy of shopify/moonly-v3; keep both in sync). SEO content script: scripts/shopify-admin/seo-content.js.
- Live: collection culottes-menstruelles (tag rule), pages faq (template page.faq), guide-des-tailles, livraison-et-retours, a-propos, contact; mentions-legales is a DRAFT with [placeholders] (needs user's legal identity, SIRET, médiateur). Blog handle conseils (4 articles). Policies refund/shipping/terms written. Menus main-menu, footer, footer-aide, footer-legal.
- User must fix in admin: shop name still "Ma boutique"; homepage SEO title in Préférences has typo "Les Culottes menstruelle" (not settable via API; shop global metafields don't override it).
- Did not publish user's personal address/email in policies (privacy).
