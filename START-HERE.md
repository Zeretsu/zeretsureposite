# Zeretsu: everything in one folder

- `worker.js`   THE WHOLE THING: your website + the Stripe store code in one file. This is the only file Cloudflare needs.
- `site/`       your website's files (for reference and backups).
- This guide.

## Put it live (about 5 minutes, no commands, no GitHub)
1. Cloudflare dashboard > **Workers & Pages** > **Create** > **Workers** > start with **Hello World** > name it `zeretsu` > **Deploy**.
   (If you already made a static-only Worker called `zeretsu`, delete it first: it can't take a Stripe key.)
2. On the Worker page click **Edit code**. Click in the code editor, select everything (Ctrl+A / Cmd+A), delete it.
   Open `worker.js` in Notepad/TextEdit, select all, copy, and paste it into the editor. It's a big file (about 860 KB), so give it a few seconds.
   Click **Deploy**.
3. **Settings** > **Variables and secrets** > **Add** > type **Secret**, name `STRIPE_SECRET_KEY`, value = your Stripe secret key
   (Stripe Dashboard > Developers > API keys). Save. Secrets apply straight away.
4. **Settings** > **Domains & routes** > **Add** > Custom domain > `zeretsu.co.uk` (the domain must be on your Cloudflare account).
5. Check: open `/api/products` on your site. It should list your Stripe products.

## Selling
Create products in Stripe (Name = the scent name, e.g. `Prism Hours`; one-off GBP default price). They appear on the matching scent page
with a Buy now button within a minute; anything else shows on `/shop/`. Metadata `sold_out` = `true` marks a drop sold out.

## Changing the website
The site is built into `worker.js`. To change text, email, shipping or pages, tell Claude what you want and you'll get a new `worker.js`
to paste in the same way (Edit code > select all > paste > Deploy). Your secrets stay.

## Before launch
- Stripe **Tax > Settings**: head office address, default tax behaviour Inclusive. No VAT is collected until you add an active UK registration (only needed once VAT-registered).
- Stripe **Developers > Webhooks**: endpoint `https://zeretsu.co.uk/api/webhook`, events `checkout.session.completed`,
  `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; add the signing secret as Secret `STRIPE_WEBHOOK_SECRET`.
  Checkout works without it and paid orders show under Payments, but order emails/stock need a small addition.
- Do one real test order and refund it. No stock cap beyond `sold_out`. Rotate your Stripe key if it was ever pasted into a chat or file.
