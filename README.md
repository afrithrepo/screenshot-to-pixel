# Mariyam Bakes

Bilingual English/Tamil artisan bakery website built with React, TypeScript, TanStack Start, Tailwind CSS and Framer Motion. This Lovable project uses TanStack Start, not the Next.js App Router. It contains the homepage, full menu, collection pages, individual treats, shopping bag, story, contact and draft policies. There is no account system, online payment or external database.

## Run locally

Install Bun, then run:

```sh
bun install
bun run dev
```

Use the local URL printed by the server. To check changes:

```sh
bun run lint
bun run test --maxWorkers=2
bun run build
```

## Update your menu

Edit `src/data/products.ts`. Each product contains a stable ID, English/Tamil name and description, category, image URL, price (INR), ingredients, shelf life, preparation time and pre-order settings. Keep unknown values `null`: the website then asks the customer to confirm them. Add verified prices as numbers, never zero as a placeholder. All menu cards, details and order messages read this file. Up to 30 products can use the same structure.

## Replace illustrative artwork

Artwork is explicitly labelled and is not product photography. Add the owner's genuine photos through Lovable, upload them as CDN assets, then place their returned URL in the product's `image` field. Preserve original logo designs. English and Tamil logos are separate original asset pointers in `src/assets`; their URLs are configured in `src/data/settings.ts`.

## Business settings

Edit `src/data/settings.ts` for the WhatsApp number (country code and digits only), Instagram URL, final website URL and contact details. The owner supplied `919489554569`. No Instagram address, street address or email is fabricated. Empty Instagram configuration displays “coming soon.” Set `websiteUrl` to the final HTTPS origin after choosing a domain. Update the Sitemap line in `public/robots.txt` to that absolute origin plus `/sitemap.xml` before launch.

## Translations

All reusable interface text is in `src/i18n/translations.ts`; each key has `en` and `ta`. Product names and descriptions live in the bilingual product file. The switcher updates the entire visible interface and remembers the choice in the browser. Document language updates accordingly. English page metadata is server-rendered. Separate crawler-visible Tamil URLs, Tamil metadata and hreflang should be added if multilingual search indexing is needed; current language choice is local to the visitor, not a separate URL.

## Ordering

The cart and language persist in browser storage; customer details are not saved. A customer enters their name, preferred date, PIN code, address and optional instructions, previews the order and then opens WhatsApp with the encoded message. They must send it themselves. Unknown prices are “to be confirmed,” not zero. Opening WhatsApp never confirms an order. Delivery area, date, availability, ingredients/allergens and final payment are confirmed manually by the bakery. No courier or payment integration is present.

## Before publishing

- Supply verified prices, descriptions, ingredients/allergens, storage, shelf life and preparation times.
- Replace illustrative artwork with genuine product photos when available.
- Review both draft policies, especially cancellations, refunds and privacy practices.
- Supply Instagram URL and any contact details you want public.
- Configure your final domain and absolute sitemap URL.
- Try the WhatsApp link on your phone. Browser checks verify the destination and message generation, but no live customer message was sent.

## Hosting

Lovable publishing is the supported deployment path for this project. Its server routes run in a Workers-compatible environment. Connect GitHub for your source copy. The Vercel/Next.js instructions in the original brief do not directly apply to this TanStack project: Vercel hosting would require selecting and testing a compatible TanStack server adapter; that migration has not been performed. A custom `.in` domain can be connected after it is supplied and publishing is configured.

## Verification

Tests cover additions, quantity edits, removal, restoration validation, unknown totals, empty orders, English/Tamil messages, encoded WhatsApp links and catalogue searching/filtering. Browser checks cover navigation, Tamil rendering/persistence, bag persistence after refresh, preview contents, the verified WhatsApp destination, mobile navigation, overflow and console errors.
