# PROJECT.md — HoyThreads Embroidery Business Website

## 1. Project Overview

HoyThreads is a modern, minimalist portfolio and storefront website for a handmade embroidery business.

The website showcases handcrafted embroidery artwork, presents products in an organised catalogue, highlights custom embroidery services, and directs customers to the existing Shopier store for purchases.

The project is intentionally built as a lightweight static website using **HTML, CSS and vanilla JavaScript**.

The current website does not require a backend or database.

The architecture is nevertheless designed so that it can later evolve into a Flask-based backend application if business requirements justify the migration.

---

## 2. Project Objectives

The website is designed to:

* Showcase handmade embroidery in a modern and visually appealing way.
* Present products through a structured catalogue.
* Display completed embroidery work in a dedicated gallery.
* Explain the custom embroidery process.
* Strengthen the HoyThreads brand identity.
* Direct customers to Shopier for purchases.
* Provide an accessible and responsive browsing experience.
* Support both English and Turkish users.
* Maintain a scalable and maintainable codebase.
* Remain suitable for GitHub Pages deployment.
* Maintain an architecture that can later be migrated to Flask if required.

---

## 3. Website Pages

| Page            | File                 | Purpose                                                                                        |
| --------------- | -------------------- | ---------------------------------------------------------------------------------------------- |
| Home            | `index.html`         | Introduces the brand, featured embroidery pieces and primary calls-to-action.                  |
| Products / Shop | `products.html`      | Displays the product catalogue rendered from structured JSON data with Shopier purchase links. |
| Gallery         | `gallery.html`       | Presents the embroidery portfolio with category filtering and image lightbox.                  |
| About           | `about.html`         | Introduces the artist, creative process and brand story.                                       |
| Custom Orders   | `custom-orders.html` | Explains personalised embroidery services and ordering workflow.                               |
| Contact         | `contact.html`       | Provides contact information, social links and relevant contact information.                   |
| 404             | `404.html`           | Displays a custom page for unavailable routes.                                                 |

### Products vs Gallery

The project intentionally separates commercial products from portfolio content.

### Products

* Available for purchase
* Display pricing
* Include Shopier purchase links
* Represent the current product catalogue

### Gallery

* Portfolio-focused
* Demonstrates craftsmanship
* May include commissions
* May include previous products
* May include artwork that is not currently for sale

A gallery item therefore does not necessarily need to correspond to an active Shopier product.

---

## 4. Information Architecture

The website is organised around the following navigation structure:

* Home
* Shop
* Gallery
* About
* Custom Orders
* Contact

Navigation must remain consistent across all pages.

Desktop devices use a horizontal navigation bar.

Mobile devices use a responsive hamburger navigation.

The website supports English and Turkish through a shared localization system.

Language selection should not create separate page implementations.

---

## 5. Folder Structure

```text
embroidery-website/

│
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
│   └── images/
│       ├── branding/
│       ├── gallery/
│       ├── products/
│       └── icons/
│
└── content/
    ├── products.json
    ├── categories.json
    ├── gallery-items.json
    └── locales/
        ├── en.json
        └── tr.json
```

The project structure should remain modular and easy to extend.

Content, presentation and application logic should remain separated wherever practical.

---

## 6. Content Model

The website separates content from presentation.

JSON files currently act as the primary source of truth for static website content.

---

### 6.1 Products

Product information is stored in:

```text
content/products.json
```

Product data includes fields such as:

* id
* name
* category
* description
* price
* image
* shopierUrl
* featured

Product IDs must remain unique.

Product information is rendered dynamically by the frontend.

---

### 6.2 Categories

Category information is stored in:

```text
content/categories.json
```

Categories provide metadata used by the product catalogue and related interface elements.

Category IDs should remain stable because they are referenced by other content.

Current categories include:

* Pop Culture
* Anime & Cartoons
* Flowers & Nature
* Animals
* Portraits
* Children's Drawings
* Original Designs
* Text Embroidery
* Custom Orders

---

### 6.3 Gallery

Gallery content is stored in:

```text
content/gallery-items.json
```

Gallery data is intentionally separated from product data.

Each gallery item can represent a portfolio piece regardless of whether the item is currently available for purchase.

Gallery functionality includes:

* Dynamic rendering
* Category filtering
* Image lightbox
* Captions
* Portfolio-oriented presentation

---

### 6.4 Localization

The website supports:

* English (`en`)
* Turkish (`tr`)

Translation files are stored in:

```text
content/locales/
├── en.json
└── tr.json
```

The localization system is implemented through shared JavaScript utilities.

The application:

1. Determines the active language.
2. Loads the corresponding translation JSON.
3. Updates localized DOM elements.
4. Updates the HTML language attribute.
5. Stores the selected language in `localStorage`.
6. Falls back to English if the requested translation cannot be loaded.

Localization should use the existing translation architecture rather than introducing separate HTML pages for each language.

---

## 7. Design System

### 7.1 Design Philosophy

HoyThreads follows a modern minimalist design language that places the embroidery itself at the centre of the user experience.

The interface should feel:

* Modern
* Warm
* Creative
* Clean
* Handmade
* Professional

The website should never feel cluttered or overly decorative.

White space is considered a design element and should be used generously to improve readability and visual balance.

---

### 7.2 Colour Palette

#### Base Colours

| Name       | Hex       | Usage                          |
| ---------- | --------- | ------------------------------ |
| White      | `#FFFFFF` | Primary background             |
| Cream      | `#FAF6F0` | Alternate sections             |
| Light Gray | `#E8E4DE` | Borders and subtle backgrounds |
| Charcoal   | `#2B2B2B` | Primary text                   |
| Soft Gray  | `#6E6A65` | Secondary text                 |

#### Accent Colours

| Colour         | Usage                       |
| -------------- | --------------------------- |
| Terracotta     | Primary actions and buttons |
| Sage Green     | Nature-related categories   |
| Dusty Blue     | Pop Culture categories      |
| Mustard Yellow | Anime & Cartoons            |
| Muted Plum     | Portraits and Custom Orders |

Accent colours should be used sparingly to maintain a clean visual hierarchy.

---

### 7.3 Typography

#### Heading Font

Fraunces

#### Body Font

Inter

Typography priorities:

* Readability
* Consistency
* Clear hierarchy
* Generous spacing
* Responsive scaling

Approximate scale:

| Token   | Usage                 |
| ------- | --------------------- |
| Display | Hero headings         |
| H1      | Page titles           |
| H2      | Section titles        |
| H3      | Card titles           |
| Body    | Paragraphs            |
| Small   | Metadata and captions |

---

### 7.4 Layout

The website follows a mobile-first responsive layout.

Breakpoints:

* Mobile: under 600px
* Tablet: 600px–900px
* Desktop: above 900px

Layout is built using CSS Grid and Flexbox.

Content is displayed inside centred containers with consistent spacing.

---

## 8. Component Library

The project uses reusable UI components.

### Navigation

* Desktop navigation
* Mobile hamburger navigation
* Active page indicator
* Sticky header
* Language switcher

### Buttons

* Primary button
* Secondary button

Buttons should provide consistent hover, focus and active states.

### Product Cards

Each product card includes:

* Image
* Category
* Title
* Description where applicable
* Price
* Shopier button

### Gallery Cards

Each gallery card includes:

* Image
* Category
* Title
* Description or caption where applicable

Gallery cards support lightbox interaction.

### Category Filters

Gallery categories are filtered through reusable filter buttons.

### Footer

The footer includes:

* Copyright
* Social media links
* Secondary navigation where applicable

---

## 9. Responsive Strategy

The website is designed using a mobile-first approach.

Responsive behaviour includes:

* Flexible layouts
* Responsive navigation
* Scalable typography
* Responsive images
* Adaptable spacing
* Consistent card layouts
* Responsive gallery behaviour
* Responsive lightbox interaction

Desktop, tablet and mobile experiences should remain visually consistent while adapting to available screen space.

---

## 10. Accessibility Requirements

Accessibility is considered a core project requirement.

The website should follow modern accessibility practices including:

* Semantic HTML5
* Keyboard accessibility
* Visible focus indicators
* Descriptive alternative text
* ARIA attributes where appropriate
* Accessible navigation
* Sufficient colour contrast
* Logical heading hierarchy
* Skip navigation link
* Responsive interaction targets

Accessibility improvements should continue throughout future development.

---

## 11. SEO Requirements

The website should follow modern SEO best practices.

Requirements include:

* Semantic HTML structure
* Unique page titles
* Descriptive meta descriptions
* Descriptive image alt text
* Clean page structure
* Open Graph metadata
* Twitter Card metadata
* Favicon support
* `robots.txt`
* `sitemap.xml`

SEO should remain lightweight and suitable for a static website while allowing future backend expansion.

---

## 12. Deployment Architecture

The current website is deployed as a static website using GitHub Pages.

Deployment is managed through GitHub Actions.

Current architecture:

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

The website does not currently require:

* A server
* A database
* Server-side rendering
* A backend API
* A build system

The deployment process should remain simple while the website remains static.

---

## 13. Current Development Phase

The static website implementation is substantially complete.

Completed project areas include:

* Foundation
* Content architecture
* Design system
* Core pages
* Secondary pages
* JavaScript functionality
* Gallery functionality
* Responsive design
* Accessibility foundation
* SEO foundation
* Performance optimization
* EN/TR localization
* GitHub Pages deployment infrastructure

The current project stage is:

**Phase 9 – Deployment & Final Validation**

The purpose of this phase is to validate the production website and complete the Static Website v1.0 release.

---

## 14. Static Website v1.0 Release Scope

The v1.0 release should include:

* Complete website pages
* Product catalogue
* Gallery
* Custom orders information
* Contact information
* Responsive design
* Accessibility improvements
* SEO foundation
* Performance improvements
* English localization
* Turkish localization
* Language switching
* GitHub Pages deployment
* Verified Shopier links
* Final production validation

The v1.0 release does not require a backend or database.

---

## 15. Future Backend Strategy — Flask v2.0

The project was originally designed with the possibility of a future Flask migration.

This migration should **not** begin simply because Flask can be added.

A backend should only be introduced when there is a clear business or operational requirement.

Potential reasons for introducing a backend include:

* Managing products through an admin panel
* Managing gallery content without editing JSON
* Database-backed product information
* Processing custom order requests
* Tracking custom order status
* Processing contact messages
* Authentication
* Image uploads
* Administrative workflows

---

### 15.1 Recommended Flask Migration

The migration should be incremental.

#### Stage 1 — Flask Application

Create:

```text
app/
├── __init__.py
├── routes/
├── services/
├── templates/
└── static/
```

---

#### Stage 2 — Jinja Templates

Convert existing pages into Jinja templates.

Example:

```text
templates/
├── base.html
├── index.html
├── products.html
├── gallery.html
├── about.html
├── custom-orders.html
├── contact.html
└── 404.html
```

A shared `base.html` should contain common layout elements such as:

* Navigation
* Language switcher
* Footer
* Common metadata

---

#### Stage 3 — Preserve Existing Content

The first Flask version should continue using the existing JSON data where practical.

For example:

```text
Flask
  ↓
products.json
categories.json
gallery-items.json
```

This avoids changing the content model and frontend behaviour unnecessarily during the first migration stage.

---

#### Stage 4 — Database

A database should be introduced only when the project requires dynamic content management.

Potential models include:

```text
Product
Category
GalleryItem
CustomOrder
ContactMessage
```

SQLite can be used during initial development.

PostgreSQL can be introduced for production when required.

---

#### Stage 5 — Admin Functionality

A future admin interface may provide:

```text
/admin

Dashboard
Products
Gallery
Categories
Custom Orders
Messages
```

Possible functionality:

* Add product
* Edit product
* Remove product
* Mark product as featured
* Manage gallery items
* Manage categories
* Review custom orders
* Update order status
* Review contact messages

---

#### Stage 6 — Production Backend Deployment

Once the backend is required, the deployment architecture will change.

The static GitHub Pages architecture:

```text
GitHub
   ↓
GitHub Pages
   ↓
Static Website
```

would become a server-based architecture such as:

```text
GitHub
   ↓
Backend Hosting
   ↓
Flask Application
   ↓
Database
```

The final hosting provider should be selected based on the requirements at that time.

---

## 16. Future Backend Data Model

A possible future data model is:

```text
Category
   │
   ├── Product
   │
   └── GalleryItem

CustomOrder
   │
   └── Customer / Order information

ContactMessage
```

The exact database structure should be designed only when the backend milestone begins.

The current JSON structure should be treated as the reference content model.

---

## 17. Project Principles

The project should remain:

* Lightweight
* Maintainable
* Modular
* Accessible
* Responsive
* SEO-friendly
* Easy to deploy
* Easy to understand
* Easy to extend
* Easy to migrate to Flask when necessary

Completed functionality should not be rewritten without a clear reason.

New functionality should extend existing architecture rather than create parallel implementations.

The simplest architecture that satisfies the current business requirement should be preferred.

---

## 18. Project Documentation

The project documentation is divided into three main documents:

### `PROJECT.md`

Defines:

* Project objectives
* Architecture
* Design system
* Content model
* Development phases
* Deployment architecture
* Future backend strategy

### `README.md`

Provides:

* Project overview
* Setup instructions
* Folder structure
* Content editing guidance
* Deployment information
* Development guidance

### `RULES.md`

Defines:

* Development rules
* Code organization principles
* AI-assisted development workflow
* File modification rules
* Git workflow

### `STATUS.md`

Defines:

* Current project phase
* Completed milestones
* Current work
* Next validation tasks
* Future milestones

`STATUS.md` should be updated whenever a meaningful project milestone is completed.

---

## 19. Long-Term Roadmap

```text
Phase 1
Foundation
        ↓
Phase 2
Content & Data
        ↓
Phase 3
Core Pages
        ↓
Phase 4
Functionality
        ↓
Phase 5
UI & Media
        ↓
Phase 6
Responsive & Accessibility
        ↓
Phase 7
SEO & Performance
        ↓
Phase 8
EN/TR Localization
        ↓
Phase 9
Deployment & Final Validation
        ↓
Static Website v1.0
        │
        │
        │  Real-world usage
        │
        ▼
Business Requirements
        │
        ▼
Flask Backend v2.0
        ↓
Database
        ↓
Admin Panel
        ↓
Custom Order Management
        ↓
Future Business Features
```

The transition from Static Website v1.0 to Flask v2.0 should be driven by actual requirements rather than technology preference.
