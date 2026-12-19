# THE 4 PILLARS — Pure South Indian Foods

An interactive restaurant showcase & quick POS billing web application built for **THE 4 PILLARS (Pure South Indian Foods)**. Customers can browse authentic dishes with real photographs and interactive 3D card depth, while staff can add ordered items, calculate GST bills, print thermal receipts, manage the menu, and export sales reports.

## Key Features
- **Interactive 3D Hero Stage (Three.js)** representing the sculpted four brass pillars and floating culinary showcase (with automatic CSS 3D fallback).
- **3D Tilt Menu Cards** with cursor-tracked perspective depth, specular glare, category filters, live search (`/` shortcut), and dish detail modals.
- **Quick Billing Counter (POS)** with table/takeaway selection, quantity steppers, discount %, 5% GST calculation (`CGST 2.5% + SGST 2.5%`), payment modes (`UPI`, `Cash`, `Card`), and **80mm thermal receipt printing**.
- **Menu Manager (Full CRUD)** to add, edit, delete, or toggle availability of dishes—supports both image URLs and local photo uploads stored in `localStorage`.
- **Orders & Sales Dashboard** with live KPIs (Revenue, Bills Completed, Average Bill, Top Dish), receipt reprinting, and **CSV Export**.

## Tech Stack
- HTML5, CSS3 (3D Transforms, Glassmorphism, `@media print`)
- Vanilla JavaScript (ES6+, `localStorage`, `IntersectionObserver`, `FileReader`)
- Three.js (`r128`)

## Brand Assets (`images/`)
- `images/logo.png` — Transparent metallic gold emblem (navbar, hero centerpiece, and footer).
- `images/logo-receipt.png` — Transparent dark-ink monochrome emblem tuned for crisp 80mm thermal receipt printing.
- `images/favicon.png` — Symmetrical 128×128 rounded crest icon for the browser tab and bookmarks.

## Layout & Branding Fixes (v2)
- Aligned all menu and POS dish cards to uniform `4:3` containers with flex-bottom pricing and clean per-card 3D tilt (no overlapping or tilted edges).
- Matched site gold accents (`#AD7228` / `#EDBD5A`) directly to the restaurant emblem.
- Included the `images/` folder automatically in `deploy-to-github.bat`.

## v4 Updates
- Placed the full **THE 4 PILLARS** gold restaurant logo large and centered inside the **right-side hero showcase** with cursor-tracked 3D tilt, ambient gold aura, rotating hairline brass ring, corner filigree accents, and floating golden sparkles (works 100% offline with zero WebGL/CDN dependency).
- Balanced the left hero column with sculpted metallic-gold **THE 4 PILLARS** display typography so the logo isn't duplicated awkwardly inside the hero card.
- Set the **actual restaurant logo image (`images/logo.png`)** as a full-screen fixed watermark background across every tab (soft translucent cards let it shine subtly behind the hero and menu, and it hides automatically when printing thermal bills).

## Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in any modern browser (or use the VS Code Live Server extension).

## Customizing Dish Photos
By default, dishes load Creative Commons photographs from Wikimedia Commons via `Special:FilePath` (with automatic inline SVG fallback if offline). To use your own photos in GitHub:
1. Create an `images/` folder inside this repo and add your `.jpg`/`.png` files.
2. In **Manage Menu**, edit any dish and set Image URL to `images/your-file.jpg` (or upload directly through the file picker).

## Image Attribution (Wikimedia Commons CC Licenses)
Photographs sourced from [Wikimedia Commons](https://commons.wikimedia.org/) under Creative Commons licenses (CC BY / CC BY-SA / CC0): `MASALA_DOSA.jpg`, `Ghee_Roast_Dosa.jpg`, `Rava_Dosa.jpg`, `Rava_masala_dosa_@_Komalas_(6055491799).jpg`, `Idli_Sambar(South_Indian).jpg`, `Medu_Vada.JPG`, `Ven_pongal.jpg`, `Uttapam_with_Coconut_Chutney.jpg`, `Appa(Sweet_or_Savory_Griddle-Cooked_Rice_Dumplings).jpg`, `Traditional_south_indian_meals.jpg`, `Bisi_Bele_Bath.jpg`, `Rava_Upma_(Suji_or_Semolina_Upma).JPG`, `Mysore_pak.jpg`, and `Filter_kaapi.JPG`.
