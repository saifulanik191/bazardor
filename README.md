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
