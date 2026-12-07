# Little Darlings: online store design preview

A clickable preview of the new online store for **@littledarlings.lb**, a kids clothing shop in Lebanon. It shows the look and the shopping flow before the real build on WooCommerce.

**Live preview:** https://eliasrbarbour.github.io/littledarlings/ (after GitHub Pages is turned on)

## Pages
- `index.html`: home, with the rainbow washing line, shop by little one, Christmas shop and how ordering works
- `shop.html`: all products with filters (size, colour, price, stock, sale, order-in)
- `product.html?id=garden`: a product with colours and sizes, with stock per size
- `product.html?id=velvet`: an order-in (drop-ship) item: no price, ask on WhatsApp or request a call back
- `bag.html`: bag, delivery by area, checkout with cash on delivery, Whish or OMT, and order confirmation
- `project.html`: about this project, for the client

Add `?lang=ar` to any page, or use the button at the top, to see the Arabic version (right to left).

## Turn on GitHub Pages
Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save. The site appears at the link above within a minute or two.

## Notes
- Plain HTML, CSS and JavaScript. No build step. To run it locally: `python3 -m http.server` in this folder.
- Products, prices, stock and delivery fees are **sample data** in `assets/js/data.js`. Nothing is charged and no order is sent.
- Product photos are CC0 (public domain) photos from the [clothing dataset](https://github.com/alexeygrigorev/clothing-dataset) by Alexey Grigorev, with the backgrounds removed. They will be replaced by the shop's own photos.
- Logo and children illustrations © Little Darlings.

## Change log
- 2026-12-07: Compact footer (one slim row on desktop, collapsible Shop / Help / Talk to us on phone). Home shows 6 brands, with 3 more sample brands behind View all.
- **7 Dec 2026**: slim banners between the home rows (Warm coats from $25 between Christmas and New arrivals; Party shoes & slippers between Best sellers and For babies).
- **7 Dec 2026**: product cards line up: name area is always two lines tall, price and the size/colour line sit at the same height on every card; "Only n left" is now a small tag on the photo.
- **7 Dec 2026**: product cards (and product/bag photos) are white with rounded corners and a light border instead of beige rectangles.
- **7 Dec 2026, product cards**: second photo on hover, heart to save favourites, quick add (pick a size without opening the product; + button on phones), sale price in red, "Only n left", size range and colour dots.
- **7 Dec 2026**: removed the Order-in block from the home page (order-in pieces are still in the menu and shop).
- **7 Dec 2026**: Shop by brand shows 4 brands with a "View all brands" button. CSS/JS links now carry a version (`?v=...`) so phones load the latest files instead of an old cached copy; bump it on every change.
- **7 Dec 2026**: home banners 10% shorter.
- **7 Dec 2026**: removed the home strip with Cash on delivery / Delivery / Whish or OMT / WhatsApp (the moving ticker already says it).
- **7 Dec 2026**: the free-delivery strip moved from the top of every page to just below the home banners, as a moving ticker (pauses on hover).
- **7 Dec 2026, rows and search**: home now has product rows you scroll left and right (Christmas shop, New arrivals, Best sellers, For babies), each with arrows and "View all". Search icon in the header opens a search box with live results; the shop page has a "Search by name" box (`shop.html?q=dress`). New `shop.html?tag=new`.
- **7 Dec 2026, simpler design (client feedback: "too complicated")**: white, product-first look like the competitor shops. Logo is now the wordmark only. One-line announcement bar instead of the scrolling one. Centred logo with a plain text menu and simple dropdowns. Removed the "Shop by little one" category section (categories are in the menu), the "How ordering works" steps, the Instagram strip and the newsletter. Product cards are plain rectangles; sub-category icons, spinning rings and floating animations are gone. Home is now: banners, New arrivals, a trust strip (cash on delivery, delivery, Whish/OMT, WhatsApp), Order-in, Best sellers, Shop by brand.
- **7 Dec 2026**: auto-scrolling banner carousel replaces the intro; EN | AR language switch.
- **6 Dec 2026**: brands, sub-categories, phone filter sheet, store data sheet.
