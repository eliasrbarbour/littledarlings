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
