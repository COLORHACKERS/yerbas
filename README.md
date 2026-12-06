# yerbas.shop

Organic herbal self care — the yerbas storefront. Built with Next.js, takes payment with Stripe Checkout, and is ready to deploy on Vercel.

---

## 1. Put it on GitHub

1. Create a new **empty** repository on github.com (e.g. `yerbas-shop`) — no README, no .gitignore.
2. Upload this folder: on the empty repo page click **“uploading an existing file”** and drag in everything **except** `node_modules` and `.next`.
   Or, from a terminal in this folder:
   ```bash
   git init && git add . && git commit -m "yerbas relaunch"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/yerbas-shop.git
   git push -u origin main
   ```

## 2. Deploy on Vercel

1. vercel.com → **Add New… → Project** → import the `yerbas-shop` repo. Framework is detected automatically (Next.js).
2. Before clicking Deploy, open **Environment Variables** and add:
   | Name | Value |
   |---|---|
   | `STRIPE_SECRET_KEY` | from Stripe → Developers → API keys (start with `sk_test_…`) |
   | `NEXT_PUBLIC_SITE_URL` | `https://yerbas.shop` (or your Vercel URL until the domain is connected) |
3. **Deploy.** You'll get a live link in about a minute.
4. **Domain:** Vercel project → Settings → Domains → add `yerbas.shop`, then copy the DNS records Vercel shows into your domain registrar.

## 3. Stripe

- Create an account at stripe.com. Use **test mode** first (`sk_test_…` key, test card `4242 4242 4242 4242`, any future date / CVC).
- When ready to sell, switch Stripe to live mode, copy the **live** secret key (`sk_live_…`) into Vercel's `STRIPE_SECRET_KEY`, and redeploy.
- Orders, receipts, refunds and payouts are all managed in the Stripe dashboard. Shipping address is collected at checkout (US only — change `allowed_countries` in `app/api/checkout/route.js`).
- Prices are read on the server from `content/products.json`, so nobody can change a price from the browser.

## 4. Updating prices & content (no coding needed)

Edit files directly on github.com (open the file → pencil icon → edit → **Commit changes**). Vercel redeploys automatically in a minute or two.

| What | File |
|---|---|
| **Prices**, names, sizes, descriptions, ingredients, product photos | `content/products.json` |
| Ingredient highlight (calendula, chamomile…) | `content/highlights.json` |
| Reviews, gallery, Instagram strip, ethos, muses, policies | `content/site.json` |
| Lab blog posts | `content/lab/*.md` (one file per post) |
| Photos | `public/images/` |

**Set a price:** in `content/products.json` change `"price": null` to a number in dollars, e.g. `"price": 48` or `"price": 48.50`. Products with `null` show **[YOUR PRICE]** and can't be checked out.

**New lab post:** copy any file in `content/lab/`, rename it (the file name becomes the URL, e.g. `rose-water.md` → `/lab/rose-water`), and edit the top section:
```
---
title: rose, slowly
tag: PLANTS
date: March 2027
order: 1          (lower numbers show first; 1 = featured)
image: /images/your-photo.jpg
alt: describe the photo
excerpt: one line for the card
shop: face        (product id for a shop button, or leave blank)
---
Write paragraphs separated by a blank line.

- lines starting with a dash
- become a list
```

**New product:** copy a product block in `products.json`, give it a unique `"id"` (used in the URL), `"categories"` (any of: face, body, lymph, lips, cycle, essentials) and an image in `public/images/`.

## 5. Email with Resend

The contact form, newsletter and waitlist sign-ups are wired to Resend.

1. **Verify your domain:** Resend → Domains → add `yerbas.shop` and copy the DNS records it shows into your registrar. (Until then you can test with the sender `onboarding@resend.dev`, which only delivers to your own Resend account email.)
2. **API key:** Resend → API Keys → create one with *Full access* (needed for Contacts).
3. **Segments (optional):** Resend → Audience → Segments → create "Newsletter" and "Waitlist"; copy each ID.
4. In **Vercel → Settings → Environment Variables** add:
   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | `re_…` |
   | `CONTACT_TO` | `hi@yerbas.shop` (where contact messages arrive) |
   | `CONTACT_FROM` | `yerbas <hello@yerbas.shop>` (any address on your verified domain) |
   | `RESEND_NEWSLETTER_SEGMENT_ID` | optional |
   | `RESEND_WAITLIST_SEGMENT_ID` | optional |
5. Redeploy (Deployments → ⋯ → Redeploy).

What happens:
- **Contact form** → an email to `CONTACT_TO`; hitting *reply* answers the customer.
- **Newsletter / waitlist** → the person is added to Resend Contacts (and to the matching Segment if you set one). Send them updates from Resend → Broadcasts.

## 6. Still to fill in

Prices, `[HOW TO USE]`, reviews, policies, lab dates, muses, loah launch date.

## Run it locally (optional)

```bash
npm install
cp .env.example .env.local   # add your Stripe test key
npm run dev                   # http://localhost:3000
```

Fonts: Americana (logo/headings — make sure your license covers web use) and Courier Prime (SIL Open Font License), both bundled in `app/fonts/`.
