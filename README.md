# GeneralStore - Premium E-Commerce

A modern, fast, and highly aesthetic general e-commerce platform built from scratch with **Next.js App Router**. This project features a custom Vanilla CSS design system, offering a premium shopping experience with features like glassmorphism and smooth animations.

## 🚀 Features

- **Next.js App Router**: Utilizing the latest Next.js 13+ features for optimal performance and SEO.
- **Premium Custom Design**: Beautifully styled using CSS variables, fluid gradients, and soft shadows without relying on external CSS frameworks like Tailwind.
- **Functional Shopping Cart**: Client-side cart state management using React Context API and `localStorage` for cross-session persistence.
- **Dynamic Product Filtering**: Easily filter through Clothing, Electronics, and Home categories using URL search parameters.
- **Mock Database**: Ready-to-use diverse placeholder data to jumpstart development.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Custom Vanilla CSS (`app/globals.css`)
- **State Management**: React Context API

## 🏃‍♂️ Getting Started

First, install the dependencies if you haven't already:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure
- `app/`: Next.js App Router pages and global CSS.
- `app/context/`: React Context for global state (e.g., Shopping Cart).
- `app/data/`: Mock database for products.
- `components/`: Reusable UI components (Navbar, Footer, ProductCard, AddToCartButton).
- `public/`: Static assets like icons and images.

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
