# GT Holidays - Full Stack Travel Booking Platform

A complete travel booking web application with React frontend and Node.js/MongoDB backend.

## Project Structure

```
travels.com-main/
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── utils/              # Utility functions (auth, api)
│   ├── data/               # Static data (constants)
│   ├── App.js              # Main app component
│   └── index.js            # Entry point
├── server/                 # Node.js/Express backend
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Authentication middleware
│   ├── server.js           # Express app
│   ├── seed.js             # Database seeding
│   └── README.md           # Backend documentation
├── public/                 # Static files
├── package.json            # Frontend dependencies
└── .env                    # Frontend environment variables
```

## Tech Stack

### Frontend
- React 19.1.1
- Create React App
- Tailwind CSS
- lucide-react (icons)

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs (password hashing)

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Frontend Setup

```bash
# Navigate to frontend directory
cd travels.com-main

# Install dependencies
npm install

# Create .env file with backend URL
echo "REACT_APP_API_URL=http://localhost:5000" > .env

# Start development server
npm start
```

Frontend runs on `http://localhost:3000`

### 2. Backend Setup

```bash
# Navigate to backend directory
cd server

# Install dependencies
npm install

# Update .env with MongoDB connection
# Default: mongodb://localhost:27017/TravelNow

# Seed initial data (optional)
node seed.js

# Start backend server (development mode)
npm run dev

# OR for production
npm start
```

Backend runs on `http://localhost:5000`

## Features

### User Authentication
- Sign up / Login
- Password hashing with bcryptjs
- JWT token-based authentication
- Forgot password functionality

### Travel Packages
- Browse travel packages
- Filter by city, category, season
- Package details and ratings
- Add/edit/delete packages (admin)

### Booking System
- Create bookings
- View booking history
- Update booking status
- Cancel bookings
- Payment status tracking

### Weather Information
- Mock weather data for destinations
- Real-time weather integration ready

### Recommendations
- Package recommendations
- User reviews and ratings

## API Documentation

### Authentication Endpoints
```
POST   /api/auth/signup              - Register new user
POST   /api/auth/login               - User login
POST   /api/auth/forgot-password     - Password reset request
```

### Packages Endpoints
```
GET    /api/packages                 - Get all packages
GET    /api/packages/:id             - Get package details
POST   /api/packages                 - Create package (admin)
PUT    /api/packages/:id             - Update package (admin)
DELETE /api/packages/:id             - Delete package (admin)
```

### Bookings Endpoints
```
POST   /api/bookings                 - Create booking
GET    /api/bookings                 - Get user bookings
GET    /api/bookings/:id             - Get booking details
PUT    /api/bookings/:id             - Update booking status
DELETE /api/bookings/:id             - Cancel booking
```

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=your_key_here
```

### Backend (server/.env)
```
MONGODB_URI=mongodb://localhost:27017/TravelNow
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:3000
```

## MongoDB Setup

### Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Default connection: `mongodb://localhost:27017/TravelNow`

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Use connection string: `mongodb+srv://username:password@cluster.mongodb.net/TravelNow`

## Database Collections

### Users
- firstName, lastName, email, phone, password (hashed), joinedDate

### Packages
- name, location, city, duration, price, rating, reviews, highlights, category, season

### Bookings
- user (ref), package (ref), numberOfTravelers, totalPrice, paymentStatus, bookingStatus, travelDate

## Running Both Frontend and Backend

### Terminal 1 - Frontend
```bash
cd travels.com-main
npm start
```

### Terminal 2 - Backend
```bash
cd server
npm run dev
```

Both should run simultaneously:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Development Workflow

1. Frontend consumes APIs from `http://localhost:5000`
2. Backend provides RESTful APIs
3. Data persists in MongoDB
4. JWT tokens for user authentication

## Next Steps

- [ ] Integrate Razorpay payment gateway
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Advanced booking filters
- [ ] User profile management
- [ ] Review and rating system
- [ ] Real weather API integration
- [ ] Deployment (Heroku/Vercel + MongoDB Atlas)

## Troubleshooting

### Backend won't connect to MongoDB
- Check MongoDB is running
- Verify MONGODB_URI in server/.env
- Check firewall/network settings

### Frontend can't reach backend
- Check backend is running on port 5000
- Verify REACT_APP_API_URL in .env
- Check CORS settings in server.js

### Port already in use
- Change PORT in .env
- Or kill process: `lsof -ti:5000 | xargs kill -9`

## License

MIT

## Support

For issues or questions, please create a GitHub issue or contact the development team.
