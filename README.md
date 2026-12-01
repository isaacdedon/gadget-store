# Dedonic Gadgets 🛍️

Uganda's most trusted gadget store — a fully static website built with HTML, CSS and vanilla JavaScript.

## 🌐 Live Site
Deploy via GitHub Pages: `https://<your-username>.github.io/gadget-store/`

## 📁 Project Structure

```
Gadget store/
├── index.html          ← Home page
├── products.html       ← Products catalogue with filters
├── about.html          ← About us, team, stats
├── contact.html        ← Contact form, map, FAQ
├── cart.html           ← Shopping cart
├── favicon.svg         ← Site favicon
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── products.js     ← Product data + shared cart functions
│   ├── main.js         ← Navbar, animations, scroll effects
│   ├── products-page.js← Filter, sort, search logic
│   ├── cart.js         ← Cart render and management
│   ├── contact.js      ← Contact form + FAQ accordion
│   └── about.js        ← About page extras
└── images/             ← All product images
```

## 🚀 Deploying to GitHub Pages

1. Push this entire folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set Source to **Deploy from a branch → main → / (root)**
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

> **Important:** Make sure the repository is **public** for GitHub Pages to work on a free account.

## ✨ Features

- 24 real products with actual photos
- Filter by category, brand, price range
- Sort by price, name and rating
- Add to cart — stored in localStorage (persists across pages)
- WhatsApp ordering — cart generates a pre-filled WhatsApp message
- Mobile responsive — works on all screen sizes
- MTN MoMo & Airtel Money payment badges
- Kampala-specific delivery zones

## 🛒 Payments
Currently directs to WhatsApp for order completion.
To add real payments, integrate [Flutterwave](https://flutterwave.com) or [Pesapal](https://www.pesapal.com) — both support Uganda.

## 📞 Contact
- WhatsApp: +256 700 123 456
- Location: Kampala Road, Kampala, Uganda
