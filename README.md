# BMI & Calorie Tracker

A comprehensive nutrition tracking application with BMI calculation, calorie logging, and weight trend analysis. Features a mobile-first progressive web app built with React, TypeScript, and Tailwind CSS.

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node->=20.19.0-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%233178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-%2338B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [Mobile-First Design](#-mobile-first-design)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Mobile-First UI
- Bottom tab navigation optimized for thumb reach on mobile devices
- Touch-friendly 44px+ tap targets for iOS accessibility compliance
- Responsive layout with horizontal scrolling on small screens
- Smooth CSS transitions for better perceived performance
- Scroll containers instead of fixed heights for better mobile UX

### BMI Calculator
- Real-time BMI calculation with visual feedback
- BMI category classification (Underweight, Normal, Overweight, Obese)
- Interactive BMI chart with reference ranges
- Color-coded category indicators with gradient visualization

### Calorie Tracker
- Manual food entry with macronutrient breakdown (Protein, Carbs, Fat)
- Daily calorie and macro targets with progress indicators
- Visual progress bars with smooth animations
- Log filtering by source (manual, barcode)
- Recent logs display with macro breakdown

### Dashboard
- User profile management (age, gender, height, weight, activity level)
- Daily nutrition summary with progress bars
- Activity level-based calorie calculations
- Quick actions for common tasks
- Responsive grid layout

### Authentication
- Email/password sign-up and sign-in page (`/login`)
- bcrypt password hashing with JWT access tokens
- Refresh-token rotation with server-side revocation (logout)
- Protected API routes via Bearer-token middleware

## 🛠 Tech Stack

### Frontend
- **React 19** - UI framework with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Zustand / Redux Toolkit** - State management

### Backend
- **Express 5** - HTTP server and API routes
- **Prisma 7** - ORM with libSQL/SQLite driver adapter
- **JWT (jsonwebtoken)** - Authentication with refresh-token rotation
- **Multer** - Image uploads for nutrition analysis

### Development Tools
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **ESLint 9** - Flat-config linting for TypeScript and React

## 📁 Project Structure

```
bmi-calorie-tracker/
├── src/
│   ├── components/
│   │   ├── Login.tsx               # Sign in / sign up page
│   │   └── unified/          # Mobile-first React components
│   │       ├── UnifiedLayout.tsx      # Main layout with tab navigation
│   │       ├── Dashboard.tsx          # User dashboard with profile
│   │       ├── CalorieTracker.tsx     # Calorie tracking component
│   │       ├── BMICalculator.tsx      # BMI calculation component
│   │       ├── AddCalorieLogForm.tsx  # Food entry form
│   │       ├── CalorieSummary.tsx     # Daily summary display
│   │       ├── CalorieLogList.tsx     # Log list with filters
│   │       ├── DashboardStats.tsx     # Dashboard statistics
│   │       └── WeightTrendChart.tsx   # Weight trend visualization
│   ├── api/                  # API client + auth routes
│   ├── controllers/          # Request handlers (calorie, nutrition)
│   ├── routes/               # Express route definitions
│   ├── services/             # Business logic (auth, calorie, vision)
│   ├── middleware/           # JWT auth + file upload middleware
│   ├── lib/                  # Auth, Prisma DB, BMI engine, OpenFoodFacts
│   ├── store/                # Zustand + Redux Toolkit auth stores
│   ├── types/                # Shared TypeScript types
│   ├── index.tsx             # React app entry point
│   ├── App.tsx               # Main application component
│   └── server.ts             # Express server entry point
├── prisma/                   # Schema, migrations, dev database
├── index.html                # HTML template
├── package.json
├── postcss.config.js
├── eslint.config.mjs         # ESLint 9 flat configuration
├── tsconfig.json
├── vite.config.ts            # Vite configuration (dev proxy → :3001)
└── README.md
```

## 🚀 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/abodoraib/bmi-calorie-tracker.git
cd bmi-calorie-tracker
```

2. **Install dependencies** (requires Node.js ≥ 20.19):
```bash
npm install
```

3. **Configure environment (optional — defaults work locally):**
```bash
cp .env.example .env
```
The app ships with a pre-populated SQLite database (`dev.db`). If the
Prisma client is missing after install, regenerate it:
```bash
npx prisma generate
```

## 🏃 Running the Application

### Development Mode

Start the frontend (Vite dev server with `/api` proxy to the backend):

```bash
npm run dev
```

In a second terminal, start the backend API server:

```bash
npm run dev:server
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:3001`
(configure via `PORT` in `.env`, see `.env.example`).

### API Endpoints

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/validate`, `POST /api/auth/refresh`, `POST /api/auth/logout`
- `GET /api/calorie/logs`, `POST /api/calorie/logs`, `GET /api/calorie/summary`, `DELETE /api/calorie/logs/:id`
- `POST /api/nutrition/analyze-image` (multipart or base64 image)
- `GET /api/profile` (JWT protected), `GET /health`

### Production Build

1. **Build the frontend:**
```bash
npm run build
```

2. **Build the backend:**
```bash
npm run build:server
```

3. **Preview the production build:**
```bash
npm run preview
```

The built application will be available in the `dist` directory.

## 📱 Mobile-First Design

The application features a mobile-first design with the following characteristics:

### Responsive Layout
- **Bottom Tab Navigation** - Optimized for thumb reach on mobile devices
- **Flexible Grid** - Adapts from 1 column (mobile) to 3 columns (desktop)
- **Scrollable Containers** - No fixed heights for better mobile UX
- **Horizontal Scroll** - Filter tabs that scroll horizontally on small screens

### Touch Optimization
- **44px+ Touch Targets** - Minimum button height for iOS accessibility
- **Active States** - Visual feedback for touch interactions (`active:` states)
- **Mobile-optimized Input** - Proper input modes (`inputMode="numeric"`, `inputMode="decimal"`)

### Form Accessibility
- **Proper Input Modes** - `inputMode="numeric"` for number fields
- **Clear Labels** - Descriptive form labels and placeholders
- **Required Validation** - HTML5 validation with proper error messages
- **ARIA Labels** - Proper aria attributes for screen readers

### Performance
- **Smooth Transitions** - CSS transitions for better perceived performance
- **Lazy Loading** - Components load only when needed
- **Optimized SVGs** - Vector charts instead of raster images
- **Code Splitting** - Vite's automatic code splitting

## 🚢 Deployment

### Deploy to Netlify

1. **Push code to GitHub**
2. **Connect repository in Netlify**
3. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Add environment variables** in Netlify dashboard
5. **Deploy**

### Deploy to Vercel

1. **Import project from GitHub**
2. **Add environment variables** in project settings
3. **Deploy**

### Deploy to GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

### Deploy to a Static Host

1. **Build the application:**
```bash
npm run build
```

2. **Upload the `dist` folder** to your web server

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch:**
```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
4. **Run linting:**
```bash
npm run lint
```

5. **Commit your changes:**
```bash
git commit -m 'Add some amazing feature'
```

6. **Push to your branch:**
```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for fast development
- All contributors and users of this project

## 📞 Support

For support, email abodoraib@gmail.com or open an issue in the GitHub repository.

---

Made with ❤️ by [Abodoraib]
