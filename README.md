# HoyThreads Embroidery Website

A modern, minimalist bilingual website for a handmade embroidery business. The website showcases embroidery artwork, presents a structured product catalogue, provides information about custom orders, and directs customers to the existing **Shopier** store for purchases.

The website is currently implemented as a lightweight static website using **HTML, CSS and vanilla JavaScript** and is deployed through **GitHub Pages**.

The project is intentionally structured so that it can later evolve into a Flask-based backend application if business requirements justify the migration.

See [`PROJECT.md`](./PROJECT.md) for the project architecture, design system, roadmap and future backend direction.

See [`RULES.md`](./RULES.md) for development rules.

See [`STATUS.md`](./STATUS.md) for the current project status.

---

## 1. Project Overview

* **Type:** Static website — HTML, CSS and vanilla JavaScript.
* **Deployment:** GitHub Pages with GitHub Actions.
* **Purpose:** Portfolio, brand website and product catalogue for a handmade embroidery business.
* **Languages:** English and Turkish (EN/TR).
* **Purchases:** Handled externally through Shopier.
* **Product source:** JSON-based content files.
* **Gallery source:** JSON-based gallery content.
* **Design:** Modern minimalist visual system with generous white space and embroidery-inspired accent colours.
* **Backend:** Not currently required. A Flask-based backend is planned as a future architectural option if business requirements justify it.

The current version is intentionally lightweight and does not require a database, server-side rendering or a build process.

---

## 2. Current Features

The current website includes:

### Pages

* Home
* Shop / Products
* Gallery
* About
* Custom Orders
* Contact
* 404 Not Found

### Product Catalogue

* Dynamic product loading from JSON
* Product categories
* Product descriptions
* Pricing information
* Featured products
* Shopier purchase links
* Product image handling

### Gallery

* Dynamic gallery content
* Category filtering
* Gallery cards
* Image lightbox
* Portfolio-oriented content separate from purchasable products

### Localization

The website supports:

* English (`en`)
* Turkish (`tr`)
* Language switching
* Persistent language preference using `localStorage`
* Translation fallback to English
* Translated navigation and interface elements
* Translated product content
* Translated gallery content
* Translated accessibility text where applicable

Translation files are stored under:

```text
content/locales/
├── en.json
└── tr.json
```

### Responsive Design

The website supports:

* Mobile
* Tablet
* Desktop

Responsive behaviour includes:

* Mobile navigation
* Responsive grids
* Flexible layouts
* Responsive images
* Scalable typography
* Adaptive spacing

### Accessibility

The project includes accessibility considerations such as:

* Semantic HTML
* Keyboard accessibility
* Focus states
* Skip navigation
* Descriptive image alt text
* Accessible navigation
* Appropriate ARIA attributes where required
* Logical heading hierarchy

### SEO

The project includes:

* Page titles
* Meta descriptions
* Open Graph metadata
* Twitter Card metadata
* Favicon
* `robots.txt`
* `sitemap.xml`
* Semantic HTML
* Descriptive image alt text

---

## 3. Folder Structure

```text
embroidery-website/

├── index.html
├── products.html
├── gallery.html
├── about.html
├── custom-orders.html
├── contact.html
├── 404.html
│
├── PROJECT.md
├── README.md
├── RULES.md
├── STATUS.md
├── robots.txt
├── sitemap.xml
│
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── pages/
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── products.js
│   │   ├── gallery.js
│   │   └── utils.js
│   │
│   ├── images/
│   │   ├── branding/
│   │   ├── gallery/
│   │   ├── products/
│   │   └── icons/
│   │
│   └── fonts/
│
└── content/
    ├── products.json
    ├── categories.json
    ├── gallery-items.json
    └── locales/
        ├── en.json
        └── tr.json
```

The project intentionally keeps content separate from presentation and JavaScript logic.

---

## 4. Content Architecture

### Products

Product data is stored in:

```text
content/products.json
```

This file contains the structured product catalogue.

Typical product fields include:

```json
{
  "id": "product-id",
  "name": "Product Name",
  "category": "category-id",
  "description": "Product description",
  "price": "250 TRY",
  "image": "assets/images/products/product.jpg",
  "shopierUrl": "https://www.shopier.com/...",
  "featured": true
}
```

Product IDs must remain unique.

---

### Categories

Category metadata is stored in:

```text
content/categories.json
```

Category IDs are used by product and gallery data to associate content with the correct category.

---

### Gallery

Gallery content is stored in:

```text
content/gallery-items.json
```

The gallery is intentionally separate from the product catalogue.

A gallery item may represent:

* A completed commission
* A previous product
* Portfolio artwork
* An artwork that is not currently available for purchase

Therefore, not every gallery item needs to have a corresponding Shopier product.

---

### Localization

Translation data is stored in:

```text
content/locales/en.json
content/locales/tr.json
```

The localization system is implemented in the shared JavaScript utilities.

The active language is stored in browser `localStorage`.

The default language is English.

If a requested translation cannot be loaded, the application falls back to English.

---

## 5. Local Development

No build tools or project dependencies are required.

Because the website loads JSON files through JavaScript, opening `index.html` directly using `file://` may be blocked by browser CORS restrictions.

A local HTTP server should therefore be used.

### Option A — VS Code Live Server

Install the Live Server extension in VS Code.

Then:

1. Open the project in VS Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

---

### Option B — Python

If Python is installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

---

### Option C — Node

If Node.js is installed:

```bash
npx serve .
```

---

## 6. Deployment

The website is deployed through **GitHub Pages**.

The repository uses the `master` branch as the current source branch.

Deployment is handled through GitHub Actions.

The GitHub Pages deployment workflow automatically runs when changes are pushed to the configured branch.

The project does not require a traditional frontend build step.

### Deployment Architecture

```text
GitHub Repository
       │
       ▼
   master branch
       │
       ▼
 GitHub Actions
       │
       ▼
 GitHub Pages
       │
       ▼
 Static Website
```

After pushing changes:

1. GitHub Actions processes the deployment.
2. The Pages deployment workflow publishes the updated static files.
3. The production website should then be checked manually.

### Deployment Validation

After each meaningful deployment, verify:

* Homepage loads correctly.
* Navigation works.
* Product catalogue loads.
* Gallery loads.
* Language switcher works.
* English content works.
* Turkish content works.
* Images load correctly.
* Shopier links work.
* Mobile navigation works.
* 404 page works.
* No unexpected browser console errors occur.

---

## 7. Content Editing Guide

Content should normally be updated through the JSON files rather than directly modifying HTML.

### Products

Edit:

```text
content/products.json
```

When adding a product:

1. Create a unique product ID.
2. Add the correct category.
3. Add the product name.
4. Add the description.
5. Add the price.
6. Add the correct image path.
7. Add the Shopier URL.
8. Set the featured state if required.
9. Add the corresponding translated content to the localization files where necessary.

---

### Categories

Edit:

```text
content/categories.json
```

Category IDs should remain stable because they are referenced by product and gallery data.

---

### Gallery

Edit:

```text
content/gallery-items.json
```

Gallery items should have unique IDs.

Gallery image paths must point to existing assets.

---

### Translations

Edit:

```text
content/locales/en.json
content/locales/tr.json
```

When adding a new translatable UI element:

1. Add the English translation.
2. Add the Turkish translation.
3. Use the existing localization key structure.
4. Apply the appropriate localization attribute in HTML or JavaScript.
5. Test both languages.

Do not create separate page implementations for English and Turkish.

The same frontend should be used for both languages.

---

## 8. Flask Migration Strategy

The current website does **not** require Flask.

The static architecture should remain the primary implementation until a real backend requirement appears.

Potential future requirements that could justify Flask include:

* Admin product management
* Database-backed products
* Gallery management
* Custom order management
* Contact form processing
* Order status tracking
* Image upload management
* Authentication
* Administrative dashboard
* Server-side business logic

When such requirements become necessary, the project can evolve into a Flask application.

### Planned Migration Direction

```text
Current

HTML
CSS
Vanilla JS
JSON
GitHub Pages
Shopier
```

Future:

```text
Flask
│
├── Jinja templates
├── Static assets
├── Database
├── Admin functionality
├── Custom order management
└── Business logic
```

The migration should be incremental rather than a complete rewrite.

### Recommended Migration Sequence

1. Create Flask application structure.
2. Move frontend assets into Flask's `static/` structure.
3. Convert HTML pages into Jinja templates.
4. Introduce a shared `base.html`.
5. Reuse existing frontend components and styles.
6. Initially continue reading the existing JSON data.
7. Introduce database models only when required.
8. Migrate product/category/gallery data into the database.
9. Introduce administrative functionality.
10. Add custom order and contact management.
11. Deploy the backend application on a server capable of running Flask.

The existing static website should remain the reference implementation during the migration.

---

## 9. Future Development Roadmap

### Current Release

**Static Website v1.0**

The current milestone focuses on:

* Website functionality
* Responsive design
* Accessibility
* SEO
* EN/TR localization
* GitHub Pages deployment
* Final production validation

### Future Backend Release

**HoyThreads v2.0**

Potential features:

* Flask backend
* Database
* Admin dashboard
* Product management
* Gallery management
* Custom order management
* Contact form processing
* Authentication
* Image upload management

These features should only be introduced when there is a clear business or operational need.

---

## 10. Project Documents

* [`PROJECT.md`](./PROJECT.md) — Project architecture, objectives, design system, roadmap and backend strategy.
* [`RULES.md`](./RULES.md) — Development and maintenance rules.
* [`STATUS.md`](./STATUS.md) — Current project progress and active milestone.

---

## 11. Development Principle

The project should remain:

* Simple
* Maintainable
* Accessible
* Responsive
* Modular
* Lightweight
* Easy to extend
* Easy to migrate to Flask when necessary

Completed functionality should not be rewritten without a clear reason.

New features should extend the existing architecture rather than introduce unnecessary parallel implementations.
