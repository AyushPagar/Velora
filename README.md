# Velora
Velora is a modern dining destination where delicious flavors meet elegance. Every dish is carefully crafted to create a memorable and delightful food experience. 🍽️✨
Velora - Elegant Restaurant Web Application

Velora is a modern, aesthetically pleasing restaurant web application built with a focus on user experience and beautiful design. It features a responsive UI, light and dark mode, user authentication, a shopping cart, and a full checkout flow.

## 🌟 Features

- **Aesthetic UI/UX**: Designed with a sophisticated Sage Green, Cream, and Dark Green color palette featuring glassmorphism, smooth gradients, and subtle micro-animations.
- **Protected Routes**: Secure access to the Home, Menu, Checkout, and Dashboard pages—users must be logged in to view the content.
- **Authentication**: Simulated Login and Registration flow utilizing React Context and `localStorage` to persist user sessions.
- **Dynamic Shopping Cart**: Add dishes, adjust quantities, calculate totals, and proceed to checkout seamlessly via a slide-out cart sidebar.
- **Checkout Flow**: Realistic checkout page capturing shipping address and payment details alongside an order summary.
- **User Dashboard**: A dedicated space for authenticated users to view their profile and (mocked) recent orders.
- **Theme Toggling**: Built-in support for switching between Light and Dark mode, with all UI components gracefully adapting to the selected theme.

## 🛠️ Tech Stack

### Frontend
- **React.js** (via Vite)
- **React Router DOM** (for client-side routing and protected routes)
- **CSS Modules** (for scoped, component-level styling)
- **Lucide React** (for modern, scalable SVG icons)
- **Context API** (for global state management of Authentication and Cart)

### Backend (Prepared/Stubbed)
- **Node.js & Express**
- **MongoDB**

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/velora-restaurant.git
   cd velora-restaurant
   ```

2. **Setup the Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`.

3. **Setup the Backend:**
   *(Note: The backend is currently a boilerplate to support future database integrations)*
   ```bash
   cd backend
   npm install
   npm start
   ```
   The backend server will run on `http://localhost:5000`.

## 📁 Project Structure (Frontend)

```
frontend/
├── public/
│   └── velora_hero.png       # Generated AI hero image
├── src/
│   ├── assets/               # Static assets
│   ├── components/           # Reusable UI components (Navbar, Footer, Cart, ProtectedRoute)
│   ├── context/              # React Context (AuthContext, CartContext)
│   ├── pages/                # Route components (Home, Menu, Dashboard, Checkout, Login, etc.)
│   ├── App.jsx               # Main application routing and providers
│   ├── index.css             # Global CSS variables, aesthetic tokens, and utility classes
│   └── main.jsx              # React entry point
```

## 🎨 Design System

The application uses a custom design system defined in `index.css`:
- **Primary (Sage Green):** `#A3B18A`
- **Secondary (Dark Green):** `#344E41`
- **Background (Cream):** `#F6F1E9`

These tokens automatically adjust when the user switches to Dark Mode for an optimal viewing experience.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
