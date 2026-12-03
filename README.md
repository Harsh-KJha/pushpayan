# Pushpayan — Florist in Patna (since 1995)

Website for **Pushpayan**, a family-run flower shop at Ujjain Complex, New Dak Bungalow Road, Lodipur, Patna, run by Mr. Anshul and his father.

Built by **Harsh Kumar (Roll No. 26120516)** for the Web Development final project, IIM Bangalore BBA DBE.

**Live site:** https://harsh-kjha.github.io/pushpayan/

## Pages
| Page | Purpose |
|---|---|
| `index.html` | Home: hero, collections, why Pushpayan, occasions, customer review themes, call to action |
| `about.html` | Family story, milestones, promises |
| `services.html` | 8 flower services with enquiry links, FAQ |
| `gallery.html` | Filterable gallery with lightbox |
| `contact.html` | Order form that sends to WhatsApp, address, hours, Google Map |

## Tech
Plain HTML5, CSS3 (Grid, Flexbox, custom properties, media queries) and vanilla JavaScript. No build step, no frameworks. Hosted on GitHub Pages.

JavaScript features: mobile menu, live "open now" status, scroll reveal, gallery filter and lightbox, form validation, WhatsApp message builder, occasion pre-fill from URL.

## Photos
Real shop photos already included: `shop-front.jpg` (storefront) and `about-flowers.jpg` (arrangement at the counter).

Every image first looks for a real photo in `images/photos/<name>.jpg`. If none is there, it shows the matching illustration from `images/art/`.
To add real shop photos, upload JPGs with these names into `images/photos/`:
`hero-bouquet, bouquets, arrangements, wedding, sympathy, corporate, gifts, puja, roses, garlands, car-decor, shop-front, about-flowers`
