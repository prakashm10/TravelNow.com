const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./config/db');
const Package = require('./models/Package');

const seedPackages = async () => {
  try {
    await connectDB();

    // Clear existing packages
    await Package.deleteMany({});

    const packages = [
      {
        name: "Golden Triangle Tour",
        location: "Delhi-Agra-Jaipur",
        city: "Delhi",
        duration: "6 Days / 5 Nights",
        price: 25999,
        originalPrice: 35999,
        rating: 4.8,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400",
        highlights: ["Taj Mahal Visit", "Red Fort", "Hawa Mahal", "City Palace"],
        description: "Experience the iconic Golden Triangle covering Delhi's heritage, Agra's Taj Mahal, and Jaipur's royal palaces.",
        season: "winter",
        category: "heritage",
      },
      {
        name: "Kerala Backwaters",
        location: "Alleppey-Kumarakom",
        city: "Kochi",
        duration: "4 Days / 3 Nights",
        price: 18499,
        originalPrice: 25499,
        rating: 4.9,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400",
        highlights: ["Houseboat Stay", "Backwater Cruise", "Spice Gardens", "Ayurvedic Massage"],
        description: "Relax in Kerala's serene backwaters with luxury houseboat stays and authentic local experiences.",
        season: "monsoon",
        category: "nature",
      },
      {
        name: "Goa Beach Paradise",
        location: "North & South Goa",
        city: "Goa",
        duration: "5 Days / 4 Nights",
        price: 22999,
        originalPrice: 32999,
        rating: 4.7,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400",
        highlights: ["Beach Resorts", "Water Sports", "Portuguese Heritage", "Nightlife"],
        description: "Enjoy pristine beaches, vibrant nightlife, and Portuguese colonial architecture in Goa.",
        season: "winter",
        category: "beach",
      },
      {
        name: "Himachal Hill Stations",
        location: "Shimla-Manali-Dharamshala",
        city: "Shimla",
        duration: "7 Days / 6 Nights",
        price: 28999,
        originalPrice: 38999,
        rating: 4.6,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        highlights: ["Snow-capped Mountains", "Adventure Sports", "Buddhist Monasteries", "Apple Orchards"],
        description: "Explore the scenic hill stations of Himachal Pradesh with adventure activities and mountain views.",
        season: "summer",
        category: "mountain",
      },
      {
        name: "Rajasthan Royal Tour",
        location: "Udaipur-Jodhpur-Jaisalmer",
        city: "Jaipur",
        duration: "8 Days / 7 Nights",
        price: 45999,
        originalPrice: 65999,
        rating: 4.8,
        reviews: 298,
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400",
        highlights: ["Desert Safari", "Palace Hotels", "Folk Performances", "Camel Rides"],
        description: "Experience royal Rajasthan with palace stays, desert safaris, and rich cultural heritage.",
        season: "winter",
        category: "heritage",
      },
    ];

    await Package.insertMany(packages);
    console.log(`✓ ${packages.length} packages seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error(`✗ Seed error: ${error.message}`);
    process.exit(1);
  }
};

seedPackages();
