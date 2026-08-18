# Full Stack Conversion - Quick Start Guide

## ✅ What Was Created

Your project has been successfully converted from a front-end only app to a full-stack application!

### Backend Structure Created:
```
server/
├── config/db.js               # MongoDB connection configuration
├── models/
│   ├── User.js                # User schema (auth, email, phone)
│   ├── Package.js             # Travel package schema
│   └── Booking.js             # Booking schema
├── routes/
│   ├── auth.js                # Authentication endpoints
│   ├── packages.js            # Package management endpoints
│   └── bookings.js            # Booking endpoints
├── middleware/
│   └── auth.js                # JWT authentication middleware
├── server.js                  # Main Express app
├── seed.js                    # Database seeding script
├── package.json               # Backend dependencies
├── .env                       # Backend environment config
└── README.md                  # Detailed backend docs
```

### Frontend Updates:
```
src/
├── utils/
│   ├── auth.js                # Existing (kept for reference)
│   └── api.js                 # NEW: Backend API calls ✨
└── .env                       # NEW: Backend URL config ✨
```

## 🚀 How to Run

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2: Update MongoDB Connection (Optional)
Edit `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/TravelNow
```

### Step 3: Start Backend (Terminal 1)
```bash
cd server
npm run dev
```

Expected output:
```
✓ Server running on port 5000
✓ Frontend should be running on http://localhost:3000
✓ MongoDB URI: mongodb://localhost:27017/TravelNow
```

### Step 4: Start Frontend (Terminal 2)
```bash
npm start
```

Frontend runs on `http://localhost:3000`

## 📊 Database Models

### Users Collection
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  phone: String,
  password: String (hashed with bcryptjs),
  profilePicture: String,
  joinedDate: Date,
  timestamps: true
}
```

### Packages Collection
```javascript
{
  name: String,
  location: String,
  city: String,
  duration: String,
  price: Number,
  originalPrice: Number,
  rating: Number,
  reviews: Number,
  image: String,
  highlights: [String],
  description: String,
  season: String,
  category: String,
  isAvailable: Boolean,
  timestamps: true
}
```

### Bookings Collection
```javascript
{
  user: ObjectId (ref: User),
  package: ObjectId (ref: Package),
  numberOfTravelers: Number,
  fullName: String,
  email: String,
  phone: String,
  address: String,
  city: String,
  postalCode: String,
  specialRequests: String,
  totalPrice: Number,
  paymentStatus: String,
  paymentMethod: String,
  transactionId: String,
  bookingStatus: String,
  bookingDate: Date,
  travelDate: Date,
  timestamps: true
}
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login with email & password
- `POST /api/auth/forgot-password` - Request password reset

### Packages
- `GET /api/packages` - Get all packages (filters: city, category, season)
- `GET /api/packages/:id` - Get package details
- `POST /api/packages` - Create package (requires auth)
- `PUT /api/packages/:id` - Update package (requires auth)
- `DELETE /api/packages/:id` - Delete package (requires auth)

### Bookings
- `POST /api/bookings` - Create booking (requires auth)
- `GET /api/bookings` - Get user's bookings (requires auth)
- `GET /api/bookings/:id` - Get booking details (requires auth)
- `PUT /api/bookings/:id` - Update booking (requires auth)
- `DELETE /api/bookings/:id` - Cancel booking (requires auth)

### Health
- `GET /api/health` - Server health check

## 🔐 Authentication Flow

1. User signs up with email/password
2. Password hashed with bcryptjs (10 salt rounds)
3. JWT token generated (expires in 7 days)
4. Token stored in localStorage (frontend)
5. Token sent with requests in Authorization header: `Bearer token`
6. Backend verifies token before accessing protected routes

## 📦 Seeding Database

To populate database with sample packages:

```bash
cd server
npm run seed
```

This will:
- Clear existing packages
- Add 5 sample travel packages
- Print success message

## 🔗 Frontend-Backend Communication

Frontend (`src/utils/api.js`) provides:
```javascript
// Auth
authAPI.login(email, password)
authAPI.signup(userData)
authAPI.forgotPassword(email)

// Packages
packagesAPI.getAll(filters)
packagesAPI.getById(id)
packagesAPI.create(data)
packagesAPI.update(id, data)
packagesAPI.delete(id)

// Bookings
bookingsAPI.create(data)
bookingsAPI.getAll()
bookingsAPI.getById(id)
bookingsAPI.update(id, data)
bookingsAPI.cancel(id)
```

## ⚠️ Important Notes

### MongoDB Not Installed Yet?
- The connection code is ready in `server/config/db.js`
- Install MongoDB when ready (Community Edition or Atlas)
- Update MONGODB_URI in `server/.env`
- Server will fail to start until MongoDB is available

### JWT Secret
- Change `JWT_SECRET` in `server/.env` to a strong, unique secret
- Currently: `your_jwt_secret_key_change_this_in_production`

### CORS Settings
- Backend allows requests from `http://localhost:3000` (configurable in `.env`)
- Change CLIENT_URL for production

## 🎯 Next Steps

1. **Install MongoDB** - Download from mongodb.com or use MongoDB Atlas
2. **Test endpoints** - Use Postman/Insomnia to test API
3. **Update frontend** - Replace mock auth.js with backend API calls
4. **Add payment** - Integrate Razorpay in PaymentModal
5. **Deploy** - Use Heroku/Railway for backend, Vercel for frontend

## 📚 Documentation

- **Backend**: `server/README.md`
- **Full Stack Setup**: `FULLSTACK_SETUP.md`
- **Frontend**: Original `README.md` (unchanged)

## ✨ Summary

Your project now has:
✅ Express backend with RESTful APIs
✅ MongoDB database models
✅ JWT authentication
✅ Password hashing with bcryptjs
✅ Frontend API client library
✅ CORS enabled
✅ Error handling
✅ Database seeding script

Everything is ready for MongoDB connection once you install it!
