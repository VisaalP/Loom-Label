# Loom & Label

Loom & Label is a fashion e-commerce storefront built with React. It brings product discovery, shopping, and a few interactive style tools together in a responsive web app.

> **Project status:** This repository contains the frontend only. Account, cart, wishlist, coupon, and order data are stored in the browser, and fit-check and custom-design flows are interactive demos—not connected to production services.

## Features

- Browse collections and view product details
- Add products and sizes to a cart, adjust quantities, and save wishlist items
- Apply demo checkout coupons: `SAVE10`, `NEWUSER`, and `FREESHIP`
- Walk through checkout and review order history and receipts
- Use the fit-check demo to prepare a try-on request (no image-generation provider is connected)
- Create and locally save a garment design brief
- Access support and chat interfaces
- Retain selected shopping data between visits using `localStorage`

## Built with

- React
- Vite
- React Router
- Tailwind CSS 

## Getting started

### Prerequisites

- Node.js (use a version compatible with the installed Vite release)
- npm

### Install and run

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Deploy to Vercel

1. Import the Git repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Use the Vite framework preset, with build command `npm run build` and output directory `dist`.
4. Deploy. The `frontend/vercel.json` rewrite sends client-side routes back to the app, so direct links and page refreshes work.

No environment variables are required for the current frontend demo. Authentication and shopping data remain in each visitor's browser; add a backend and production authentication before handling real accounts, payments, or orders.

## Available scripts

Run these from the `frontend/` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `frontend/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Application routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/collection` | Product collection |
| `/product/:productId` | Product details |
| `/cart` | Shopping cart |
| `/place-orders` | Checkout |
| `/orders` | Order history |
| `/receipt` | Receipt |
| `/wishlist` | Wishlist |
| `/login` | Login |
| `/fit-check` | Virtual try-on request demo |
| `/create-design` | Custom design brief builder |
| `/about` | About |
| `/contact` | Contact |
| `/support` | Support |

## Project structure

```text
frontend/
├── public/          # Public assets
├── scripts/         # Project scripts
└── src/
    ├── assets/      # Images and product catalog data
    ├── components/  # Shared UI components
    ├── context/     # Shop state and browser persistence
    ├── pages/       # Route-level screens
    └── utils/       # Shared utilities and tests
```

## Notes

- The shop state provider persists cart, wishlist, orders, demo user, and coupon data in browser `localStorage`.
- Account creation and sign-in are frontend demonstrations. Account records and password hashes are stored in browser `localStorage`; this is not production authentication. No server-side authentication, order processing, or payment provider is configured.
- Visitors must sign in or create an account before viewing storefront pages. Logging out returns to the sign-in screen.
- The fit-check page prepares and displays request inputs locally; it does not upload photos to an AI service or generate try-on images.
- Design briefs are saved in the current browser and are not submitted to a production or manufacturing service.