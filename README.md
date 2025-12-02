# 🍼 BabyBliss - Mini E-commerce Demo

A full-stack TypeScript e-commerce application inspired by FirstCry.com, built with the MERN stack. Features authentication, guest cart functionality, PWA capabilities, push notifications, and a responsive vanilla CSS design.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Folder Structure](#-folder-structure)
- [Environment Variables](#-environment-variables)
- [Installation & Setup](#-installation--setup)
- [Running the Application](#-running-the-application)
- [Deployment Guide](#-deployment-guide)
- [Screenshots](#-screenshots)
- [For Internship Submission](#-for-internship-submission)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Project Overview

**BabyBliss** is a modern, production-ready mini e-commerce platform demonstrating full-stack development capabilities. The application allows users to browse baby products, manage a shopping cart (even as guests), authenticate securely, and complete purchases. It includes Progressive Web App (PWA) features for offline access and push notifications.

### Key Highlights

- ✅ Full TypeScript implementation (backend + frontend)
- ✅ JWT-based authentication with token refresh
- ✅ Guest cart functionality (localStorage)
- ✅ Protected checkout routes
- ✅ PWA with offline support
- ✅ Web Push Notifications
- ✅ Responsive design with vanilla CSS
- ✅ Clean, modular codebase

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Context API** - State management (Auth, Cart)
- **Axios** - HTTP client
- **Service Worker** - PWA & offline support
- **Vanilla CSS** - Styling (no frameworks)

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **web-push** - Push notifications
- **CORS** - Cross-origin resource sharing

### Development Tools
- **Nodemon** - Auto-reload for backend
- **ts-node** - TypeScript execution
- **ESLint** - Code linting

---

## ✨ Features

### Authentication
- User signup and login
- JWT token-based authentication
- Token stored in localStorage with automatic refresh
- Protected routes (checkout requires authentication)
- User session persistence on page reload

### Shopping Experience
- Browse all products on homepage
- View detailed product pages
- Add products to cart (works for guests)
- Update cart quantities
- Remove items from cart
- Guest cart persists in localStorage
- Cart preserved after login/logout

### Checkout
- Protected checkout page (login required)
- Order processing with stock validation
- Order history (backend ready)

### Progressive Web App (PWA)
- Installable on mobile and desktop
- Offline support for homepage
- Service worker caching
- Web app manifest
- Responsive design for all devices

### Push Notifications
- Demo button to test push notifications
- VAPID key integration
- Service worker push event handling
- Notification click handlers

### UI/UX
- Responsive layout (mobile, tablet, desktop)
- Vanilla CSS animations (fade-in, hover effects)
- Loading states and skeletons
- Error handling with user-friendly messages
- Clean, modern design

---

## 📁 Folder Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   └── db.ts                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.ts     # Auth logic (signup, login, me)
│   │   ├── productController.ts  # Product CRUD
│   │   ├── orderController.ts   # Checkout logic
│   │   └── notificationController.ts # Push notifications
│   ├── models/
│   │   ├── User.ts               # User schema
│   │   ├── Product.ts            # Product schema
│   │   ├── Order.ts              # Order schema
│   │   └── PushSubscription.ts  # Push subscription schema
│   ├── routes/
│   │   ├── authRoutes.ts         # /api/auth endpoints
│   │   ├── productRoutes.ts      # /api/products endpoints
│   │   ├── orderRoutes.ts        # /api/orders endpoints
│   │   └── notificationRoutes.ts # /api/notifications endpoints
│   ├── middleware/
│   │   ├── authRequired.ts       # JWT protection middleware
│   │   └── errorHandler.ts       # Global error handler
│   ├── utils/
│   │   └── jwt.ts                # JWT sign/verify utilities
│   ├── seed.ts                   # Database seeding script
│   └── index.ts                  # Express app entry point
├── public/                       # Static assets
├── dist/                          # Compiled JavaScript
├── package.json
├── tsconfig.json
└── .env                          # Environment variables
```

### Frontend Structure
```
frontend/
├── public/
│   ├── index.html                # HTML entry point
│   ├── manifest.json             # PWA manifest
│   └── icons/                    # PWA icons
├── src/
│   ├── components/
│   │   ├── Navbar.tsx            # Navigation bar
│   │   ├── ProductCard.tsx       # Product card component
│   │   ├── AddToCartButton.tsx   # Add to cart button
│   │   ├── NotificationDemoButton.tsx # Push notification demo
│   │   ├── Loader.tsx            # Loading spinner
│   │   └── Skeleton.tsx          # Skeleton UI
│   ├── pages/
│   │   ├── HomePage.tsx          # Product listing
│   │   ├── ProductDetailPage.tsx # Product details
│   │   ├── CartPage.tsx          # Shopping cart
│   │   ├── LoginPage.tsx         # Login form
│   │   ├── SignupPage.tsx        # Signup form
│   │   ├── CheckoutPage.tsx      # Checkout (protected)
│   │   └── NotFoundPage.tsx     # 404 page
│   ├── contexts/
│   │   ├── AuthContext.tsx       # Authentication state
│   │   └── CartContext.tsx       # Cart state
│   ├── routes/
│   │   └── ProtectedRoute.tsx   # Route protection wrapper
│   ├── services/
│   │   ├── axios.ts              # Axios instance with interceptors
│   │   ├── authService.ts       # Auth API calls
│   │   ├── productService.ts     # Product API calls
│   │   └── notificationService.ts # Push notification API
│   ├── styles/
│   │   ├── global.css            # Global styles
│   │   ├── layout.css            # Layout styles
│   │   ├── navbar.css            # Navbar styles
│   │   ├── product.css           # Product styles
│   │   ├── auth.css              # Auth page styles
│   │   ├── cart.css              # Cart styles
│   │   └── animations.css        # Animation keyframes
│   ├── service-worker.ts         # Service worker logic
│   ├── vite-env.d.ts            # Vite type definitions
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # React entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env                          # Environment variables
```

---

## 🔐 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend/` directory:

```env
# Server Configuration
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
MONGO_URI=mongodb://localhost:27017/babybliss
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/babybliss

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=604800

# VAPID Keys for Push Notifications
VAPID_SUBJECT=mailto:admin@babybliss.com
VAPID_PUBLIC_KEY=your-vapid-public-key
VAPID_PRIVATE_KEY=your-vapid-private-key
```

### Frontend (.env)

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_BASE=http://localhost:5000/api
VITE_VAPID_PUBLIC=your-vapid-public-key
```

### Generating VAPID Keys

To generate VAPID keys for push notifications, run:

```bash
npm install -g web-push
web-push generate-vapid-keys
```

This will output:
- **Public Key**: Copy to both `VAPID_PUBLIC_KEY` (backend) and `VITE_VAPID_PUBLIC` (frontend)
- **Private Key**: Copy to `VAPID_PRIVATE_KEY` (backend only, never expose to frontend)

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/babybliss.git
cd babybliss
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example and fill in values)
cp .env.example .env
# Edit .env with your MongoDB URI and other values

# Generate VAPID keys (if not done already)
web-push generate-vapid-keys

# Seed the database with sample products
npm run seed
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd ../frontend

# Install dependencies
npm install

# Create .env file
# Add VITE_API_BASE and VITE_VAPID_PUBLIC (use same public key from backend)
```

---

## ▶️ Running the Application

### Development Mode

#### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

#### Start Frontend Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

### Production Build

#### Build Backend

```bash
cd backend
npm run build
npm start
```

#### Build Frontend

```bash
cd frontend
npm run build
# Serve the dist/ folder with a static server
npm run serve
```

---

## 🌐 Deployment Guide

### Backend Deployment (Render / Railway / Heroku)

#### Using Render

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install && npm run build`
4. Set start command: `cd backend && npm start`
5. Add environment variables:
   - `MONGO_URI` (MongoDB Atlas connection string)
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `VAPID_PUBLIC_KEY`
   - `VAPID_PRIVATE_KEY`
   - `VAPID_SUBJECT`
   - `CLIENT_URL` (your frontend URL)
   - `PORT` (usually auto-set by Render)

#### Using Railway

1. Create a new project on Railway
2. Deploy from GitHub
3. Set root directory to `backend`
4. Add environment variables (same as above)
5. Railway auto-detects Node.js and runs the app

#### Using Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create babybliss-backend`
4. Set buildpack: `heroku buildpacks:set heroku/nodejs`
5. Add environment variables via Heroku dashboard
6. Deploy: `git push heroku main`

### Frontend Deployment (Vercel / Netlify)

#### Using Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend: `cd frontend`
3. Run: `vercel`
4. Add environment variables:
   - `VITE_API_BASE` (your backend URL + `/api`)
   - `VITE_VAPID_PUBLIC`
5. Deploy: `vercel --prod`

#### Using Netlify

1. Connect GitHub repository to Netlify
2. Set build directory: `frontend`
3. Set build command: `cd frontend && npm install && npm run build`
4. Set publish directory: `frontend/dist`
5. Add environment variables (same as Vercel)
6. Deploy

### Important Production Notes

#### HTTPS Requirement
- **Push notifications require HTTPS** in production
- Both backend and frontend must be served over HTTPS
- Vercel, Netlify, Render, Railway all provide HTTPS by default

#### CORS Configuration
- Update `CLIENT_URL` in backend `.env` to your production frontend URL
- Example: `CLIENT_URL=https://babybliss.vercel.app`

#### Environment Variables
- Never commit `.env` files to Git
- Use platform-specific environment variable settings
- Keep VAPID keys secure (private key only in backend)

---

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Product Detail
![Product Detail](screenshots/product-detail.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Login Page
![Login Page](screenshots/login.png)

### Checkout (Protected)
![Checkout](screenshots/checkout.png)

### PWA Installation
![PWA Install](screenshots/pwa-install.png)

---

## 🎓 For Internship Submission

### Project Summary

**BabyBliss** is a full-stack TypeScript e-commerce application demonstrating modern web development practices. The project showcases:

- **Backend Development**: RESTful API with Express, MongoDB, JWT authentication, and web-push integration
- **Frontend Development**: React with TypeScript, PWA capabilities, responsive design, and state management
- **Full-Stack Integration**: Seamless communication between frontend and backend with proper error handling
- **Advanced Features**: Progressive Web App, push notifications, guest cart functionality, protected routes

### Demo Links

- **Live Demo**: [https://babybliss-demo.vercel.app](https://babybliss-demo.vercel.app) *(Update with your deployment URL)*
- **GitHub Repository**: [https://github.com/yourusername/babybliss](https://github.com/yourusername/babybliss) *(Update with your repo URL)*

### Test Credentials

You can create a new account via the signup page, or use these test credentials:

```
Email: test@babybliss.com
Password: test123
```

*(Note: These are example credentials. Update if you've seeded test users.)*

### Features Implemented

✅ User authentication (signup/login)  
✅ JWT token management with refresh  
✅ Guest cart functionality  
✅ Protected checkout route  
✅ Product listing and detail pages  
✅ Shopping cart management  
✅ PWA with offline support  
✅ Push notifications  
✅ Responsive design  
✅ Error handling and loading states  
✅ Clean, modular codebase  

### Technical Highlights

- **TypeScript** throughout the entire stack
- **RESTful API** design
- **JWT authentication** with secure token handling
- **MongoDB** with Mongoose ODM
- **Service Worker** for PWA capabilities
- **Vanilla CSS** (no frameworks) with animations
- **Axios interceptors** for automatic token attachment
- **Context API** for state management
- **Protected routes** with React Router

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Inspired by [FirstCry.com](https://www.firstcry.com)
- Icons and images from [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com)
- Built with ❤️ using the MERN stack

---

**⭐ If you found this project helpful, please give it a star!**

