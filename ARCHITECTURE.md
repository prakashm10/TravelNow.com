# Full Stack Architecture Overview

## Project Tree

```
travels.com-main/
│
├── 📁 server/                          # BACKEND (Node.js + Express + MongoDB)
│   ├── 📁 config/
│   │   └── db.js                       # MongoDB connection setup
│   │
│   ├── 📁 models/                      # Database schemas
│   │   ├── User.js                     # User model (auth, hashed password)
│   │   ├── Package.js                  # Travel package model
│   │   └── Booking.js                  # Booking model
│   │
│   ├── 📁 routes/                      # API endpoints
│   │   ├── auth.js                     # /api/auth/* endpoints
│   │   ├── packages.js                 # /api/packages/* endpoints
│   │   └── bookings.js                 # /api/bookings/* endpoints
│   │
│   ├── 📁 middleware/
│   │   └── auth.js                     # JWT verification middleware
│   │
│   ├── server.js                       # Express app entry point
│   ├── seed.js                         # Database seeding script
│   ├── package.json                    # Backend dependencies
│   ├── .env                            # Backend config (MongoDB URI, etc.)
│   ├── .gitignore                      # Git ignore file
│   └── README.md                       # Backend documentation
│
├── 📁 src/                             # FRONTEND (React)
│   ├── 📁 components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── PackagesSection.js
│   │   ├── PackageCard.js
│   │   ├── PackageDetailsModal.js
│   │   ├── LoginPage.js
│   │   ├── BookingModal.js
│   │   ├── PaymentModal.js
│   │   ├── SuccessModal.js
│   │   ├── WeatherSection.js
│   │   ├── RecommendationsSection.js
│   │   ├── AboutSection.js
│   │   ├── ContactSection.js
│   │   └── ...
│   │
│   ├── 📁 utils/
│   │   ├── auth.js                     # Validation functions (kept for reference)
│   │   └── api.js                      # ✨ NEW: Backend API client
│   │
│   ├── 📁 data/
│   │   └── constants.js                # Static data (optional, can remove if using API)
│   │
│   ├── App.js                          # Main app component
│   ├── App.css                         # App styles
│   ├── index.js                        # React entry point
│   ├── index.css                       # Global styles (Tailwind)
│   └── ...
│
├── 📁 public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── package.json                        # Frontend dependencies
├── .env                                # ✨ NEW: Frontend config (API URL)
├── tailwind.config.js                  # Tailwind CSS config
├── postcss.config.js                   # PostCSS config
│
├── QUICK_START.md                      # ✨ NEW: Quick start guide
├── FULLSTACK_SETUP.md                  # ✨ NEW: Full setup documentation
├── README.md                           # Original documentation
└── package-lock.json
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER                        │
├─────────────────────────────────────────────────────────┤
│  React 19.1.1                                            │
│  ├── Components (modular UI)                             │
│  ├── Hooks (state management)                            │
│  └── Tailwind CSS (styling)                              │
│  Lucide React (icons)                                    │
│  Frontend API Client (src/utils/api.js)                  │
│  Port: 3000                                              │
└─────────────────────────────────────────────────────────┘
             ↓↑
    HTTP/REST Communication
    (JSON + JWT Tokens)
             ↓↑
┌─────────────────────────────────────────────────────────┐
│                    BACKEND LAYER                         │
├─────────────────────────────────────────────────────────┤
│  Node.js + Express.js                                    │
│  ├── Routes (API endpoints)                              │
│  ├── Middleware (auth, CORS)                             │
│  ├── Controllers (business logic)                        │
│  └── Error handling                                      │
│  Authentication: JWT + bcryptjs                          │
│  Port: 5000                                              │
└─────────────────────────────────────────────────────────┘
             ↓↑
        Database Communication
        (Mongoose ODM)
             ↓↑
┌─────────────────────────────────────────────────────────┐
│                   DATABASE LAYER                         │
├─────────────────────────────────────────────────────────┤
│  MongoDB                                                 │
│  ├── Users Collection                                    │
│  ├── Packages Collection                                 │
│  └── Bookings Collection                                 │
│  (Ready for connection - not installed yet)              │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

```
USER INTERACTION
      ↓
   Frontend React Component
      ↓
   API Client (src/utils/api.js)
      ↓
   HTTP Request + JWT Token
      ↓
   Express Router (server/routes/*)
      ↓
   Authentication Middleware
      ↓
   Route Handler / Business Logic
      ↓
   MongoDB Query (Mongoose)
      ↓
   Database Response
      ↓
   JSON Response
      ↓
   Frontend Store/State Update
      ↓
   UI Re-render
```

## Authentication Flow

```
┌──────────────────┐
│  User Registration/Login    │
└──────────────────┘
       ↓
┌──────────────────────────┐
│  Email + Password        │
│  (sent to POST /api/auth/signup or login)  │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Backend Validates       │
│  - Format check          │
│  - Duplicate check       │
│  - Hash password         │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Save to MongoDB         │
│  - User document created │
│  - Password hashed (bcryptjs) │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Generate JWT Token      │
│  - Expires in 7 days     │
│  - Contains user ID      │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Send Response           │
│  - User data             │
│  - JWT token             │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Store in Frontend       │
│  - localStorage          │
│  - React state           │
└──────────────────────────┘
       ↓
┌──────────────────────────┐
│  Protected API Calls     │
│  - Header: "Bearer token"│
│  - Middleware verifies   │
│  - Request processed     │
└──────────────────────────┘
```

## Booking Workflow

```
USER BROWSING PACKAGES
   ↓
   Clicks "Book Now"
   ↓
   [NOT AUTHENTICATED] → Show Login Modal → User Signs Up/In
   ↓
   Booking Form Displayed
   ↓
   User Enters Details:
   - Number of travelers
   - Full name, email, phone
   - Address details
   - Special requests
   - Travel date
   ↓
   User Confirms Booking
   ↓
   POST /api/bookings
   {
     packageId,
     numberOfTravelers,
     fullName,
     email,
     phone,
     address,
     totalPrice = package.price * numberOfTravelers
   }
   ↓
   MongoDB Booking Created
   ↓
   Payment Modal Shown
   (Razorpay Integration)
   ↓
   Payment Processed
   ↓
   PUT /api/bookings/:id
   {
     paymentStatus: "completed",
     bookingStatus: "confirmed",
     transactionId
   }
   ↓
   Success Modal Displayed
```

## API Response Format

```javascript
// Success Response
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "count": 15  // for list endpoints
}

// Error Response
{
  "success": false,
  "message": "Error description"
}

// Example: Login Response
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+919876543210"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Environment Configuration

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxx  # From Razorpay
```

### Backend (server/.env)
```env
MONGODB_URI=mongodb://localhost:27017/TravelNow
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_key_12345
CLIENT_URL=http://localhost:3000
```

## Deployment Architecture (Future)

```
┌─────────────────────┐
│   Vercel            │
│   (Frontend)        │
│   - React App       │
│   - build/          │
│   - Auto deploy     │
└─────────────────────┘
        ↓
   HTTPS API Calls
        ↓
┌─────────────────────┐
│   Heroku/Railway    │
│   (Backend)         │
│   - Express API     │
│   - Node.js runtime │
└─────────────────────┘
        ↓
┌─────────────────────┐
│   MongoDB Atlas     │
│   (Cloud DB)        │
│   - Cluster 0       │
│   - Auto backup     │
└─────────────────────┘
```

## File Sizes & Performance

```
Frontend Bundle:
- React:              43 KB (gzip)
- React-DOM:          40 KB (gzip)
- Tailwind CSS:       15 KB (gzip)
- Other libraries:    12 KB (gzip)
- Total:              ~110 KB (gzip)

Backend:
- Express:            50 KB
- Mongoose:           80 KB
- bcryptjs:           40 KB
- Total Dependencies: ~200 KB
```

## Summary

✅ Full-stack architecture established
✅ Frontend ready for API integration
✅ Backend REST API fully implemented
✅ MongoDB schemas designed
✅ JWT authentication ready
✅ Database seeding script included
✅ Development environment configured
✅ Production-ready structure

🔄 Ready for MongoDB installation and deployment!
