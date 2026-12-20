# My Wardrobe — Final Project

My Wardrobe helps people rediscover clothes they already own and put outfits together. This final extends the HTML/CSS midterm into an interactive wardrobe, retaining its 33 clothing items, seven categories, mint palette, serif wordmark, and three inspiration outfits.

- GitHub Pages address: `https://fionacc1799.github.io/WebDevClassNotes/FINAL/`

## What changed after the midterm

- Search by name, category, subcategory, brand, or color while typing.
- Combine category, color, brand, and favorite filters, with result counts and a no-results message.
- Sort names A–Z or Z–A within the existing sections; restore original order.
- Favorite and unfavorite clothes; keep favorites after a reload.
- Select 2–8 pieces and preview the selected clothes before saving a named outfit.
- View, edit, and delete saved outfits; undo the latest deletion before leaving the page.
- Keep favorites and outfits in this browser using localStorage and JSON.
- Use a GSAP entrance timeline and one section reveal per page, smooth anchor navigation, and reduced-motion support.

## Try it

Open Closet, search for `knitwear`, and choose Black. Clear filters, favorite a piece, then turn on Favorites only. Clear filters again, select two or more pieces, enter an outfit name, and save it. Open Outfits to edit the look. Reload to check that the saved look remains.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Original closet content plus filters and an outfit builder |
| `outfits.html` | Saved looks and original outfit inspiration |
| `css/style.css` | Custom Flexbox layouts, responsive styles and controls |
| `js/catalog.js` | Array of objects describing the original clothing items |
| `js/storage.js` | Read, validate and save favorites and outfits |
| `js/closet.js` | Search, filters, sorting, favorites and outfit editing |
| `js/outfits.js` | Render saved looks, delete and undo |
| `js/motion.js` | GSAP timeline and ScrollTrigger section reveal |
| `img/` | The original midterm WebP clothing images |

## Run locally

No package installation or build step is needed. Serve the repository with a static web server, then open `/FINAL/`. For example, run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/FINAL/`.

Opening HTML files directly allows browsing, but browser storage behavior for `file:` URLs varies. Use the local server (or the hosted link after publication) to reliably share saved data between the two pages.

## Storage and scope

Favorites and outfits belong to the current browser and origin. They do not sync between devices, browsers, a local preview, and the hosted site. Clearing website data removes them. There is no account, password, upload, database or server-side storage in this version. The garment catalog is fixed to the midterm collection. These boundaries keep the project focused on the JavaScript covered after the midterm.

GSAP and ScrollTrigger load from jsDelivr. If the network or CDN is unavailable, the core wardrobe remains usable without animation.

## Process and code overview

The implementation preserves the original semantic HTML and CSS, adds an object-based catalog, then connects controls to the DOM. `matchesFilters()` tests each active condition; `render()` updates visibility, sorting, counts and empty sections. `saveWardrobe()` writes JSON before updating the in-memory state, so a failed save does not appear successful.

## Credits

The base design and clothing images are carried over from this repository's `MidtermProject`. Brand labels identify garments and do not imply affiliation. Original product-image URLs were not recorded in the midterm repository. Whering informed the original wardrobe-grid concept. GSAP supplies animation. Codex assisted with the final implementation, refactoring, documentation and testing.
