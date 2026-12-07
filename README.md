[README.md](https://github.com/user-attachments/files/35979825/README.md)
# Hugoz Shawarma Spot

A lightweight, mobile-first website for Hugoz Shawarma Spot in Apo and Karu, Abuja. It uses plain HTML, CSS, and JavaScript. Orders and event enquiries are handed off to the selected branch in WhatsApp; there is no server or online payment processing.

## Run locally

The menu is loaded from `js/menu.json`, so serve the folder over HTTP instead of opening `index.html` directly.

1. Install Python 3, or use any static file server.
2. From the project folder, run `python -m http.server 8000`.
3. Visit <http://localhost:8000>.

Alternatively, with Node.js installed, run `npx serve .` and open the local URL it prints. No build step or npm dependencies are required.

## Edit the menu and prices

Edit `js/menu.json`. Each item has an `id`, `name`, `category`, `description`, `price`, `image`, and `alt`. Prices are whole naira amounts. Categories are `shawarma`, `combos`, `drinks`, and `extras`; the category tabs use these values. Product images currently use sample Unsplash URLs. Replace each `image` value with a local path such as `assets/images/classic-chicken.webp` and add the compressed image there. The menu cards lazy-load their images.

The listed prices and menu descriptions are starter examples, not confirmed Hugoz prices. Update them before publishing. The cart subtotal does not include delivery fees; the selected branch should confirm any fee on WhatsApp.

## Change branch phone numbers

Update both branch numbers wherever displayed in `index.html` (the call, branch WhatsApp, and floating WhatsApp links) and the `BRANCHES` object at the top of `js/main.js`. WhatsApp numbers must use country code digits with no `+`, spaces, or punctuation, e.g. `2348067299445`. The phone number shown to customers can use spaces for readability. If the default floating WhatsApp button should point to a different branch, change its `wa.me` URL in `index.html`.

The phone forms validate Nigerian mobile formats. If Hugoz accepts another range, update `validNigeriaPhone()` and the two form `pattern` attributes in `index.html` together.

## Replace photos and brand art

- Replace the image files in `assets/images/` for the hero and your own local product/event photography. The hero SVG is a custom vector illustration and can be swapped with an optimized `.webp` or `.jpg`; update its references in `index.html` and the Open Graph `og:image` meta tag.
- Replace `assets/icons/logo.svg` with the approved logo asset, keeping the same filename to update the header, footer, favicon, and About section together.
- The menu/gallery/outdoor photos are sample imagery; use business-owned images before launch. Gallery captions and review text are explicitly marked as sample content in the page. Replace them with real photos and customer-approved reviews.
- The Google Maps embeds search for the branch names and neighbourhoods because a street address was not supplied. Update the two iframe `src` URLs and the map links in `index.html` to the verified branch addresses or map pins.
- Opening hours currently direct visitors to contact the branch. Replace that text in `index.html` when the current hours are confirmed.

## Update business details and SEO

Edit the title, description, Open Graph values, and JSON-LD Restaurant data in the `<head>` of `index.html`. Update social handles and links in the Contact and Footer sections if the official account URLs change. Use a public canonical URL and absolute `og:image` URL after the site is deployed.

## Deploy free

This is a static site; publish the project root (the directory containing `index.html`). Keep the `css`, `js`, and `assets` folders alongside it.

### Netlify

Create a free Netlify account, choose **Add new site → Deploy manually**, and drag the project folder (or its ZIP) into the deploy area. No build command or publish directory is needed. For Git-based deployment, connect the repository and leave the build command blank; set the publish directory to `.`.

### Vercel

Import the repository in Vercel, select **Other** as the framework preset, leave the build command blank, and set the output directory to `.`. Deploy.

### GitHub Pages

Push the project to a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select the main branch and root (`/`), then save. GitHub Pages serves `index.html` from the repository root.

After deployment, test the site on a real phone and verify the two WhatsApp targets, map pins, prices, delivery area, and live branch hours.

## Suggested next upgrades

- Add online payments with Paystack or Flutterwave and a secure server-side order flow.
- Add order status updates and delivery tracking.
- Add an admin dashboard for managing products, stock, orders, and event enquiries.
