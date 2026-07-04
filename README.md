# BMI & Calorie Tracker

A comprehensive nutrition tracking application with BMI calculation, calorie logging, and weight trend analysis. Features a mobile-first progressive web app with RESTful API backend.

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node->=18.0.0-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%233178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-%23212930.svg?logo=Prisma&logoColor=white)](https://www.prisma.io/)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Database Setup](#-database-setup)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Mobile-First Design](#-mobile-first-design)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### BMI Calculator
- Real-time BMI calculation with visual feedback
- BMI category classification (Underweight, Normal, Overweight, Obese)
- Interactive BMI chart with reference ranges
- Historical BMI tracking and trend analysis

### Calorie Tracker
- Manual food entry with macronutrient breakdown (Protein, Carbs, Fat)
- Barcode scanning integration with Open Food Facts API
- Daily calorie and macro targets
- Visual progress indicators with animated progress bars
- Log filtering by source (manual, barcode, image recognition)

### Dashboard
- User profile management (age, gender, height, weight, activity level)
- Weight trend visualization with SVG charts
- Daily nutrition summary
- Activity level-based calorie calculations
- Weight history tracking

### Authentication
- JWT-based authentication
- Refresh token system
- Password hashing with bcrypt
- Protected API routes

## 🛠 Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma ORM** - Database ORM
- **SQLite** - Lightweight database

### Development Tools
- **ESLint** - Code quality
- **Prettier** - Code formatting
- **tsx** - TypeScript execution

## 📁 Project Structure

```
bmi-calorie-tracker/
├── prisma/
│   └── schema.prisma          # Prisma schema and database models
├── src/
│   ├── api/
│   │   ├── auth.routes.ts    # Authentication routes
│   │   └── client.ts         # API client configuration
│   ├── components/
│   │   ├── unified/          # Mobile-first components
│   │   │   ├── UnifiedLayout.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── CalorieTracker.tsx
│   │   │   ├── BMICalculator.tsx
│   │   │   ├── AddCalorieLogForm.tsx
│   │   │   ├── CalorieSummary.tsx
│   │   │   ├── CalorieLogList.tsx
│   │   │   ├── DashboardStats.tsx
│   │   │   └── WeightTrendChart.tsx
│   │   ├── calorie/          # Legacy calorie components
│   │   └── dashboard/        # Legacy dashboard components
│   ├── middleware/
│   │   └── authMiddleware.ts # Authentication middleware
│   ├── routes/
│   │   └── nutrition.routes.ts # Nutrition API routes
│   ├── services/
│   │   ├── authService.ts
│   │   ├── bmiService.ts
│   │   ├── calorieService.ts
│   │   └── visionService.ts
│   ├── store/
│   │   ├── index.ts
│   │   ├── configureStore.ts
│   │   ├── authStore.ts
│   │   └── authSlice.ts
│   ├── lib/
│   │   ├── auth.ts           # Authentication utilities
│   │   ├── db.ts             # Database client
│   │   └── bmiEngine.ts      # BMI calculation logic
│   ├── types/                # TypeScript type definitions
│   ├── app.ts                # Express app entry point
│   └── index.tsx             # React app entry point
├── .env                      # Environment configuration
├── .gitignore
├── index.html                # HTML template
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts            # Vite configuration
└── README.md
```

## 🚀 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/your-username/bmi-calorie-tracker.git
cd bmi-calorie-tracker
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env` and update with your values
   - See [Environment Variables](#-environment-variables) section

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL="file:./dev.db"

# Vision API (Optional - for image recognition)
VISION_API_URL=https://vision-api.example.com/analyze
VISION_API_KEY=your-vision-api-key

# Image Processing
MAX_IMAGE_SIZE=5242880
UPLOAD_DIR=./uploads
```

## 🗄️ Database Setup

The application uses SQLite with Prisma ORM for database management.

1. **Run database migrations:**
```bash
npx prisma migrate dev --name init
```

2. **Or push schema directly (development only):**
```bash
npx prisma db push
```

3. **Open Prisma Studio (database browser):**
```bash
npx prisma studio
```

## 🏃 Running the Application

### Development Mode

1. **Start the backend server (in one terminal):**
```bash
npm run dev
```
Backend will run on `http://localhost:3001`

2. **Start the Vite dev server (in another terminal):**
```bash
npm run dev
```
Frontend will run on `http://localhost:3000`

The Vite config automatically proxies `/api` requests to the backend.

### Production Build

1. **Build the application:**
```bash
npm run build
```

2. **Start the production server:**
```bash
npm start
```

## 📖 API Documentation

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### POST `/api/auth/login`
Authenticate user and return JWT token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Nutrition Endpoints

#### GET `/api/nutrition/analyze`
Analyze food image (requires Vision API configuration).

#### POST `/api/calorie/logs`
Add a new calorie log entry.

**Request (Bearer Token Required):**
```json
{
  "foodName": "Chicken Breast",
  "calories": 165,
  "proteinG": 31,
  "carbohydratesG": 0,
  "fatG": 3.6,
  "source": "manual",
  "barcode": "1234567890123"
}
```

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "foodName": "Chicken Breast",
  "calories": 165,
  "proteinG": 31,
  "carbohydratesG": 0,
  "fatG": 3.6,
  "source": "manual",
  "recordedAt": "2024-01-15T10:30:00.000Z"
}
```

#### GET `/api/calorie/logs`
Get calorie logs for a date range.

**Query Parameters:**
- `userId` (required)
- `startDate` (required, format: YYYY-MM-DD)
- `endDate` (required, format: YYYY-MM-DD)

#### GET `/api/calorie/summary`
Get daily calorie summary.

**Query Parameters:**
- `userId` (required)
- `date` (required, format: YYYY-MM-DD)

**Response:**
```json
{
  "totalCalories": 2450,
  "totalProteinG": 180,
  "totalCarbohydratesG": 300,
  "totalFatG": 75,
  "targetCalories": 2500,
  "targetProteinG": 150,
  "targetCarbohydratesG": 312,
  "targetFatG": 69
}
```

#### DELETE `/api/calorie/logs/:id`
Delete a calorie log entry.

## 📱 Mobile-First Design

The application features a mobile-first design with the following characteristics:

### Responsive Layout
- **Bottom Tab Navigation** - Optimized for thumb reach on mobile devices
- **Flexible Grid** - Adapts from 1 column (mobile) to 3 columns (desktop)
- **Scrollable Containers** - No fixed heights for better mobile UX

### Touch Optimization
- **44px+ Touch Targets** - Minimum button height for iOS accessibility
- **Active States** - Visual feedback for touch interactions
- **Horizontal Scroll** - Filter tabs that scroll horizontally on small screens

### Form Accessibility
- **Proper Input Modes** - `inputMode="numeric"` for number fields
- **Mobile-optimized Input** - Decimal and numeric keyboards
- **Clear Labels** - Descriptive form labels and placeholders

### Performance
- **Smooth Transitions** - CSS transitions for better perceived performance
- **Lazy Loading** - Components load only when needed
- **Optimized Images** - SVG charts instead of raster images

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

### Deploy to Heroku

1. **Create Heroku app:**
```bash
heroku create your-app-name
```

2. **Add environment variables:**
```bash
heroku config:set NODE_ENV=production
heroku config:set DATABASE_URL="your-database-url"
```

3. **Deploy:**
```bash
git push heroku main
```

### Deploy to DigitalOcean App Platform

1. **Connect GitHub repository**
2. **Set build command:** `npm install && npm run build`
3. **Set start command:** `node dist/app.js`
4. **Add environment variables**
5. **Deploy**

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch:**
```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
4. **Run linting and type checking:**
```bash
npm run lint
npm run type-check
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

### Code Style

- Follow TypeScript best practices
- Use functional components with hooks
- Maintain mobile-first responsive design
- Write clear, descriptive commit messages

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- [Open Food Facts](https://world.openfoodfacts.org/) for barcode data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Prisma](https://www.prisma.io/) for database ORM
- All contributors and users of this project

## 📞 Support

For support, email abodoraib@gmail.com or open an issue in the GitHub repository.

---

Made with ❤️ by Abodoraib
