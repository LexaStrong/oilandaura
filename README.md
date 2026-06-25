# Oil & Aura

Welcome to the **Oil & Aura** e-commerce web application! This platform provides a seamless, mobile-first shopping experience tailored for customers looking for premium perfumes, body splashes, and apparel at affordable prices.

## 🌟 Overview

Oil & Aura is a custom-built, lightweight e-commerce storefront. Designed to be fast and responsive, the application operates purely on vanilla web technologies (HTML, CSS, JavaScript) without relying on heavy frameworks. It utilizes a Single Page Application (SPA) architecture, using hidden/shown DOM elements to transition between the Home, Shop, and Checkout views.

## ✨ Key Features

- **Mobile-First Design**: Optimized for mobile users with a sticky bottom navigation bar, a clean side-drawer menu, and touch-friendly product interactions.
- **Product & Testimonial Slideshows**: Dynamic carousels on the home screen highlight trending items and positive customer feedback.
- **Seamless Cart Management**: A sliding cart drawer that uses `localStorage` to persist users' carts across sessions. It supports variant selection (e.g., sizes, colors) and dynamic quantity updates.
- **WhatsApp Checkout Integration**: Instead of a traditional payment gateway, the checkout form generates a fully formatted text invoice and seamlessly redirects the customer to a secure WhatsApp chat to finalize their order and delivery details.
- **Search & Filtering**: Instantly search for products by name or switch between categories (e.g., 100ml Perfumes, Body Splashes, Apparel).
- **SEO & AEO Optimized**: Implements structured data (JSON-LD), robust meta tags, Open Graph, and Twitter Cards to ensure high visibility on search engines and social media platforms.

## 🛠️ Technology Stack

- **HTML5**: Semantic structure, integrated SEO tags, and accessibility attributes.
- **CSS3**: Custom design tokens (variables), modern flex/grid layouts, smooth CSS animations, and media queries for responsive behavior.
- **Vanilla JavaScript (ES6+)**: Handles all state management, routing, event listeners, cart logic, and DOM manipulation without external libraries.

## 🚀 Getting Started

Since the application uses vanilla web technologies, there is no build step or package manager required.

1. Clone the repository:
   ```bash
   git clone https://github.com/LexaStrong/oilandaura.git
   ```
2. Navigate to the project folder:
   ```bash
   cd oilandaura
   ```
3. Open `index.html` in your preferred web browser, or use a local development server (like VS Code Live Server or Python's `http.server`) to view the application:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📜 License

This project is proprietary for Oil & Aura. All rights reserved.
