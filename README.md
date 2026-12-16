# 🛒 বাজার দর — BazarDor

একটি আধুনিক বাংলা বাজারদর ওয়েব অ্যাপ্লিকেশন, যেখানে চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম-দুধ ও মসলার আজকের দাম, দামের পরিবর্তন এবং বাজারভিত্তিক দামের তুলনা এক জায়গায় দেখা যায়।

A modern Bangla daily market-price web application built with Next.js and BetterAuth. Users can browse today's prices for rice, lentils, oil, vegetables, fish, meat, eggs and spices, track daily price changes, and compare prices across different markets in Bangladesh.

## 🔗 Links

- **Live Demo:** _Add your deployment URL here after deploying on Vercel_
- **GitHub Repository:** _Add your repository URL here_

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| **Next.js 16 (App Router)** | UI, routing, server components, proxy-based route protection |
| **React 19 + TypeScript** | Type-safe component architecture |
| **Tailwind CSS v4** | Responsive styling and custom theming |
| **BetterAuth** | Email/password + Google + GitHub authentication |
| **MongoDB Atlas** | User/session persistence via BetterAuth Mongo adapter |
| **react-hot-toast** | Toast notifications for auth, validation and protected routes |
| **Lucide React** | Icons |
| **HeroUI / shadcn-ui** | UI primitives and design system |
| **Public BazarDor API** | Live product, category and market data |

## ✨ Key Features

1. **Live Price Ticker** — An infinite scrolling marquee below the navbar showing each product's emoji, name, current price per unit and percentage change (▲/▼).
2. **Daily Market Sections** — Home page highlights the **Top 6 risers (আজ দাম বেড়েছে ▲)** and **Top 6 fallers (আজ দাম কমেছে ▼)**, followed by the full product catalog.
3. **Product Catalog & Sorting** — Responsive product-card grid with category pages, numeric price sorting (`ডিফল্ট`, `দাম: কম থেকে বেশি`, `দাম: বেশি থেকে কম`) and Bengali numerals.
4. **Product Details with Market Comparison** — Protected product detail page showing today's price, min/max/average price summary and a market-by-market price table (বাজারভিত্তিক আজকের দাম).
5. **Complete Authentication Flow** — BetterAuth email/password sign-up and sign-in, plus Google and GitHub social login, with success/error toasts, protected-route redirect notices and logout.
6. **Profile Management** — Logged-in users can view their profile and update their name from a dedicated `/profile/update` page.
7. **Responsive & Polished UX** — Mobile-first layout, mobile navbar menu, skeleton loaders while data loads, empty/404 states with a "হোম পেজে ফিরে যান" CTA, and custom 404 page.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- A MongoDB Atlas connection string
- Google and GitHub OAuth apps (for social login)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URL=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build & Lint

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 🔐 OAuth Callback URLs

Add these callback URLs to your Google/GitHub OAuth apps:

- **Local:** `http://localhost:3000/api/auth/callback/google` and `http://localhost:3000/api/auth/callback/github`
- **Production:** `https://<your-domain>/api/auth/callback/google` and `https://<your-domain>/api/auth/callback/github`

## ☁️ Deployment (Vercel)

1. Push the repository to GitHub and import it into Vercel.
2. Add all environment variables listed above in **Project Settings → Environment Variables**.
3. Set `BETTER_AUTH_URL` to your production URL (e.g. `https://your-app.vercel.app`).
4. Add the production OAuth callback URLs to Google/GitHub OAuth settings.
5. Allow Vercel connections in MongoDB Atlas network access.
6. Deploy and verify hard-refreshing `/product/[slug]` and `/category/[slug]`.

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/signin, signup      # Authentication pages
│   ├── api/auth/[...all]/route.ts # BetterAuth handler
│   ├── category/[slug]/page.tsx   # Category products page
│   ├── product/[slug]/page.tsx    # Protected product details page
│   ├── profile/page.tsx           # My profile
│   ├── profile/update/page.tsx    # Update name form
│   ├── not-found.tsx              # Custom 404
│   └── layout.tsx, page.tsx
├── components/
│   ├── category/                  # Category list, skeleton, empty states
│   ├── home/                      # Hero banner and home product sections
│   ├── product/                   # Product details + skeleton
│   ├── shared/                    # Navbar, ticker, footer, cards, toasts
│   └── ui/                        # shadcn-ui primitives
├── lib/
│   ├── auth.ts                    # BetterAuth server config
│   ├── auth-client.ts             # BetterAuth client
│   └── products.ts                # API helpers + Bengali formatting
└── proxy.ts                       # Route protection (product + profile)
```

## 🌐 Data Source

- API: `https://openapi.programming-hero.com/api/bazardor`
- Endpoints used: `/products`, `/categories`

## 📝 Notes

- Email verification and password reset are intentionally disabled per assignment instructions.
- Prices are indicative and may vary by market condition.

---

**বাজার দর — প্রয়োজনীয় পণ্যের দাম এক নজরে।**
