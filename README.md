# BELLA VISTA — Luxury Fine Dining Experience

A cinematic, page-by-page restaurant website built with **pure HTML5, CSS3 and vanilla ES6 JavaScript**. No frameworks, no libraries, no build step.

Instead of a long scrolling page, every section fills the screen (`100vh`) and only one page is visible at a time, with smooth transitions between them.

## Features

- **Cinematic navigation:** Next and Previous buttons, keyboard arrows, touch swipe, mouse wheel and a floating glass dock.
- **Smooth page switching** with fade and zoom transitions.
- **Loader screen** with an animated logo and progress line.
- **Eight pages:** Welcome, Home, Menu, Chefs, Gallery, Reservation, Contact and Thank You.
- **Interactive menu** with category tabs (Starters, Main Course, Desserts, Drinks), rendered from a data object.
- **Validated forms** for reservation and contact, with floating labels and a confirmation message.
- **Animated statistics** counters in the gallery.
- **2026 aesthetic:** glassmorphism, animated aurora background, film grain, gold shimmer text and a custom cursor on desktop.
- **Fully responsive:** desktop, laptop, tablet, phone and small phone, with no horizontal scrolling.
- **Accessible and performant:** semantic HTML, ARIA labels, focus styles, reduced-motion support, lazy-loaded images, and background videos that pause when off-screen.
- **Deep links:** open any page directly, for example `index.html#menu`.

## Project structure

```
BELLA VISTA/
├── index.html
├── README.md
├── css/
│   ├── style.css         # variables, layout, components, pages
│   ├── animation.css     # keyframes, reveals, page transitions
│   └── responsive.css    # breakpoints
├── js/
│   └── app.js            # all logic, in one file
└── assets/               # photos and videos (see below)
```

## Getting started

1. Open the project folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (recommended so the videos autoplay reliably), or open the file directly in a browser.

An internet connection is needed for Google Fonts and Font Awesome, which load from CDNs. After changing CSS or JS, hard-refresh with `Ctrl + Shift + R`.

## Media files

All media lives in `assets/`. The site shows an elegant gradient placeholder for any missing image, so you can add files at any time.

| Section | File | Where it is set |
|---|---|---|
| Welcome and Home video | `bar view.mp4` | `index.html` |
| Thank You video | `videos/ending.mp4` | `index.html` |
| Chefs | `micro.jpg`, `isabella.jpg`, `olivia.jpg` | `index.html` |
| Gallery | `inte.jpg`, `sign.jpg`, `bar.jpg`, `cooking.jpg`, `dinn.jpg` | `index.html` |
| Reservation | `bella.jpg` | `index.html` |
| Menu dishes | one photo per dish, named after the dish | `js/app.js` |

### Menu photos

Each menu card loads a photo named exactly after its dish from `assets/`, for example `Wagyu Steak.jpg`. Spaces and capital letters must match, because hosting servers are case-sensitive.

| Category | Files |
|---|---|
| Starters | `Seared Scallops.jpg`, `Beef Carpaccio.jpg`, `Burrata Tower.jpg`, `Lobster Bisque.jpg` |
| Main Course | `Wagyu Steak.jpg`, `Atlantic Salmon.jpg`, `Truffle Pasta.jpg`, `Rack of Lamb.jpg` |
| Desserts | `Chocolate Lava Cake.jpg`, `Crème Brûlée.jpg`, `Tiramisu Classico.jpg`, `Gold Leaf Soufflé.jpg` |
| Drinks | `Bella Martini.jpg`, `Smoked Old Fashioned.jpg`, `Champagne Flight.jpg`, `Emerald Spritz.jpg` |

If a photo has a different name or type, add it as a fourth value on that dish's line in the `DISHES` object:

```js
['Wagyu Steak', 'Grilled wagyu with truffle butter sauce.', 68, 'my-steak.png'],
```

To keep menu photos in a different folder, change `IMAGE_DIR` at the top of `js/app.js`.

Tips: keep videos under about 10 MB (1080p, H.264, muted), avoid spaces in new filenames where you can, and compress images to WebP or optimised JPG.

## Customising

**Colours and spacing:** edit the CSS variables at the top of `css/style.css`.

```css
:root {
  --black: #050806;
  --green: #123524;
  --gold:  #d4af37;
  --white: #f7f4ec;
}
```

**Menu items:** edit the `DISHES` object at the top of `js/app.js` (name, description, price, optional image).

**Restaurant details:** update the address, phone, email and opening hours in `index.html` (Reservation and Contact sections).

## Code organisation

`app.js` is split into labelled sections: Config and data, Utilities, Loader, Navigation, Menu, Gallery, Forms, Animations and Media, and Init. It runs inside a single IIFE, so nothing leaks into the global scope. `style.css` follows the same idea with numbered sections and shared variables.

## Controls

| Action | Desktop | Mobile |
|---|---|---|
| Next page | Right or Down arrow, Next button, mouse wheel | Swipe left |
| Previous page | Left or Up arrow, Previous button | Swipe right |
| Jump to a page | Dock | Dock |

## Next steps

- Connect the forms to a backend or a service such as Formspree or EmailJS.
- Embed a Google Map in the contact section.
- Replace the sample restaurant details with real content.

## Tech stack

HTML5 · CSS3 (custom properties, grid, flexbox, backdrop-filter) · JavaScript ES6 · Google Fonts (Cormorant Garamond, Poppins) · Font Awesome 6

---

Crafted with passion. © 2026 Bella Vista.