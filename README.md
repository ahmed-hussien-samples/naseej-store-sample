# naseej-store-sample (sample project)

A sample e-commerce store by Ahmed Hussien (Cairo). All data is fictional demo data. Not a real shop, nothing is for sale, test-mode checkout only.

- `web/`: React + Vite + TypeScript + Tailwind + shadcn/ui-style components, English and Arabic (RTL), light and dark. Deployed on GitHub Pages.
- `api/`: Hono on Cloudflare Workers with Neon Postgres: catalog and search, coupons, checkout with stock check (test card 4242 4242 4242 4242, 4000 0000 0000 0002 simulates a decline), order tracking, and an admin area (orders, products, coupons, stats).

Each browser gets its own private demo workspace, seeded on first visit. Admin login is on the Admin page: admin@naseej.demo / demo1234.

Live: https://ahmed-hussien-samples.github.io/naseej-store-sample/

Run: `cd web && npm i && VITE_API_URL=<api url> npm run dev`. API secrets: DATABASE_URL, ADMIN_KEY, SESSION_SECRET.


## Image credits (added)
- Jean jacket.jpg (NikosLikomitros), CC0: https://commons.wikimedia.org/wiki/File:Jean_jacket.jpg
- Trousers MET 40.482 front CP4.jpg (Unknown), CC0: https://commons.wikimedia.org/wiki/File:Trousers_MET_40.482_front_CP4.jpg
- Marie Lutrell, Silk Scarf, 1941, NGA 12762.jpg (Marie Lutrell), CC0: https://commons.wikimedia.org/wiki/File:Marie_Lutrell,_Silk_Scarf,_1941,_NGA_12762.jpg
- Seto linen shirt (Saatse Museum).jpg (Unknown authorUnknown author), CC0: https://commons.wikimedia.org/wiki/File:Seto_linen_shirt_(Saatse_Museum).jpg
- Adele Dejak Tote Bag h014.jpg (Adele Dejak), CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Adele_Dejak_Tote_Bag_h014.jpg

- canvas-cap: "Polo Sport Baseball Cap / Hat" by Menswear Market, BY, https://www.flickr.com/photos/85546319@N04/15938417431
- camel-coat: "60's camel cape swing coat" by CastawayVintage, BY, https://www.flickr.com/photos/44483053@N05/5182682533
