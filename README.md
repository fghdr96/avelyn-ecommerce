# Avelyn — eCommerce

Avelyn is a modern, minimal eCommerce website designed around four lifestyle categories: **Beauty**, **Tech**, **Home**, and **Fragrance**.

It features a clean editorial aesthetic, intuitive navigation, responsive layouts, and a smooth shopping experience.

---

## 🎥 Demo

Avelyn is live and deployed on Netlify.

🔗 **Live Demo:**  https://avelyn-ecommerce.netlify.app

You can browse products, explore product details, add items to your cart and wishlist, and authenticate with Auth0 to access your profile and wishlist.

---

## ✨ Features

* 🛍️ Browse products by category
* 🔎 Explore and filter products
* 📦 Product detail pages
* 🖼️ Product image gallery with hover zoom
* 🔍 Fullscreen product image modal
* ❤️ Wishlist functionality
* 🔐 Auth0 authentication
* 👤 Protected user profile
* 🛒 Shopping cart with Redux Toolkit
* 📱 Responsive mobile, tablet, and desktop layouts
* 🦴 Loading skeletons
* 🔔 Toast notifications
* 📩 Newsletter subscription
* 📄 Contact page
* ℹ️ About page
* 🔒 Privacy Policy
* ⚖️ Terms & Conditions
* 🔝 Scroll restoration and Back to Top button
* 🧭 Client-side navigation with React Router

---

## 🛠️ Tech Stack

* **React** — UI development
* **Material UI (MUI)** — Component library and styling
* **Redux Toolkit** — Cart and application state management
* **React Router** — Client-side routing
* **Auth0** — Authentication and protected pages
* **Axios** — API requests
* **React Hot Toast** — Notifications
* **DummyJSON API** — Product data

---

## 🎨 Categories

Avelyn currently features four main lifestyle categories:

* 💄 Beauty
* 💻 Tech
* 🏠 Home
* 🌸 Fragrance

---

## 🎯 Design Philosophy

Avelyn follows a minimal, editorial-inspired design approach with:

* Soft neutral colors
* Clean typography
* Rounded UI elements
* Spacious layouts
* Subtle animations
* Responsive design
* A premium, calm visual aesthetic

The design was inspired by modern lifestyle and premium retail brands, with a focus on simplicity, usability, and visual consistency.

---

## 🧩 Project Structure

```text
src/
├── assets/
├── components/
├── data/
├── pages/
├── redux/
├── routes/
├── services/
├── theme/
├── App.jsx
└── ...
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/fghdr96/avelyn-ecommerce.git
cd avelyn-ecommerce
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root of the project and add your Auth0 configuration:

```env
REACT_APP_AUTH0_DOMAIN=your-auth0-domain
REACT_APP_AUTH0_CLIENT_ID=your-auth0-client-id

```

Make sure your `.env` file is included in `.gitignore` and is **not committed to GitHub**.

### 4. Start the development server

```bash
npm start
```

The application will be available at:

http://localhost:3000

---

## 📦 Build for Production

```bash
npm run build
```
---


## 👩🏻‍💻 Author

**Farnaz**

Computer Engineer & Frontend Developer

---

## 📄 License

This project was created as a personal portfolio project.
