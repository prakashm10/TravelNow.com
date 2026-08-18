# Backend Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (already created, but update if needed):
```
MONGODB_URI=mongodb://localhost:27017/TravelNow
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production
CLIENT_URL=http://localhost:3000
```

## Running the Backend

### Development Mode (with auto-restart on changes):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## Seeding Initial Data

To seed the database with travel packages:

```bash
node seed.js
```

This will create 5 sample travel packages in the database.

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset

### Packages
- `GET /api/packages` - Get all packages (with optional filters: city, category, season)
- `GET /api/packages/:id` - Get single package
- `POST /api/packages` - Create package (authenticated)
- `PUT /api/packages/:id` - Update package (authenticated)
- `DELETE /api/packages/:id` - Delete package (authenticated)

### Bookings
- `POST /api/bookings` - Create booking (authenticated)
- `GET /api/bookings` - Get user's bookings (authenticated)
- `GET /api/bookings/:id` - Get single booking (authenticated)
- `PUT /api/bookings/:id` - Update booking (authenticated)
- `DELETE /api/bookings/:id` - Cancel booking (authenticated)

### Health Check
- `GET /api/health` - Server health status

## Database Setup

### Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service
3. Update `MONGODB_URI` in `.env` if using non-default port

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Update `MONGODB_URI` in `.env` with connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/TravelNow?retryWrites=true&w=majority
```

## Key Features

- JWT authentication with bcrypt password hashing
- User registration and login
- Travel package management
- Booking system with payment tracking
- Validation and error handling
- CORS enabled for frontend communication
- Role-based access control (basic)

## MongoDB Collections

### Users
- firstName, lastName, email, phone, password, profilePicture, joinedDate

### Packages
- name, location, city, duration, price, originalPrice, rating, reviews, image, highlights, description, season, category, isAvailable

### Bookings
- user (reference), package (reference), numberOfTravelers, fullName, email, phone, address, city, postalCode, specialRequests, totalPrice, paymentStatus, paymentMethod, transactionId, bookingStatus, bookingDate, travelDate

## Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/TravelNow |
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |
| JWT_SECRET | JWT signing secret | (must be set) |
| CLIENT_URL | Frontend URL for CORS | http://localhost:3000 |

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `sudo systemctl start mongod` (Linux) or `brew services start mongodb-community` (Mac)
- Check MONGODB_URI in .env

### Port Already in Use
- Change PORT in .env
- Or kill the process: `lsof -ti:5000 | xargs kill -9`

### CORS Errors
- Ensure CLIENT_URL in .env matches your frontend URL
- Frontend must send requests with `Content-Type: application/json`

## Next Steps

1. Update the frontend to use backend APIs instead of mock data
2. Implement payment gateway integration (Razorpay/Stripe)
3. Add email notifications
4. Implement admin dashboard
5. Add more validation and error handling
