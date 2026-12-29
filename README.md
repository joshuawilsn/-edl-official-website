# Energy Distribution Label website

Static site. No installation, dependencies, build step or environment variables.

## Run locally
Open `index.html`, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Edit (all in `products.js`)
- **Images:** add files to an `images/` folder, then list their paths in a product's `images` (front, back, detail). Set the home image with `CONFIG.heroImage`.
- **Products:** add a row to `PRODUCTS` with a unique id, collection key, name and description. A new collection goes in `COLLECTIONS`.
- **Price, stock, colours, sizes:** edit the fields in the `.map()` block. To set one product only, add after the list: `PRODUCTS.find(p => p.id === "electrical-cap").sizes = ["One size"];`
- **Social links, emails:** `CONFIG.social` and `CONFIG.email`.

## Deploy
Upload these files to the root of a GitHub repository. Then either:
- **Vercel:** Add New Project, import the repository, framework "Other", no build command.
- **GitHub Pages:** Settings, Pages, deploy from the `main` branch, root folder.

## Before launch
- [ ] Logo, product and campaign photography
- [ ] Prices, availability, colours, sizes, materials
- [ ] Social URLs and enquiry emails
- [ ] Newsletter endpoint
- [ ] Payment provider. `checkoutUrl` is a plain link and does **not** send the bag contents; itemised checkout needs a provider integration.
- [ ] Confirm the origin story and copy
- [ ] Privacy, delivery and returns policies

## Limits
Pages use `#/` addresses, so search engines see mostly one page. For per-product SEO, move to Next.js.
