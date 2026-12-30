# EDL official website

Plain HTML, CSS and JavaScript. Nothing to install or build.
Live: https://joshuawilsn.github.io/-edl-official-website/

## Files
| File | What it holds | Edit it? |
|---|---|---|
| `products.js` | Products, collections, contacts | Yes, most changes happen here |
| `pages.js` | Page wording and layout | With care |
| `stage2.js` | Development, journal, community, calibration | Yes, lists at the top |
| `app.js` | Menu, bag, buttons | Rarely |
| `styles.css` | Colours, type, spacing | With care |
| `index.html` | The page that loads everything | Rarely |
| `.webp`, `.svg` files | Garment pictures | Add new ones here |

## Common changes (`products.js`)
Text goes inside quotes. Keep the commas and brackets.

- **Price:** find the product and change `price: null` to `price: "GHS 000"` (your real price).
- **Sizes or colours:** `sizes: ["S","M","L"]`
- **New photo:** upload it next to the other files, then add `"my-photo.webp"` to that product's `images` list. Capital letters must match exactly. The first image is the main one.
- **New product:** copy a whole `{ ... }` block, separate blocks with a comma and give it a new `id`. It appears in Collections. To show it on Home, add the `id` to `CHAPTERS`.
- **New collection:** add it to both `COLLECTIONS` and `CHAPTERS`.
- **Contacts:** fill in `CONFIG`.

## Preview
Unzip, then open `index.html` in a browser.

## Publish
On a computer, open your repository, choose **Add file > Upload files**, drag in everything inside the project folder (all files stay at the top level, with no folders) and commit. Wait a few minutes, then refresh the live site.

If something breaks after an edit, a missing comma or quote is the usual cause. Open the file's **History** on GitHub to restore the previous version.
