const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Movie = require('./models/Movie');
const Settings = require('./models/Settings');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cinelooms', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Sample data
const users = [
  {
    username: 'admin',
    email: 'admin@cinelooms.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    username: 'moderator',
    email: 'moderator@cinelooms.com',
    password: 'mod123',
    role: 'moderator'
  },
  {
    username: 'user',
    email: 'user@cinelooms.com',
    password: 'user123',
    role: 'user'
  }
];

const movies = [
  {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    releaseYear: 2010,
    rating: 8.8,
    category: 'Hollywood',
    posterUrl: 'https://image.tmdb.org/t/p/w300//edfe2092cc1396661380c15e0749d8ba142be85a.jpg',
    director: 'Christopher Nolan',
    writers: ['Christopher Nolan'],
    stars: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy'],
    country: 'United States',
    language: 'English',
    genres: ['Action', 'Adventure', 'Sci-Fi']
  },
  {
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    releaseYear: 2008,
    rating: 9.0,
    category: 'Hollywood',
    posterUrl: 'https://image.tmdb.org/t/p/w300//qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    director: 'Christopher Nolan',
    writers: ['Jonathan Nolan', 'Christopher Nolan'],
    stars: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    country: 'United States',
    language: 'English',
    genres: ['Action', 'Crime', 'Drama']
  },
  {
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    releaseYear: 2014,
    rating: 8.6,
    category: 'Hollywood',
    posterUrl: 'https://image.tmdb.org/t/p/w300//gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    director: 'Christopher Nolan',
    writers: ['Jonathan Nolan', 'Christopher Nolan'],
    stars: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    country: 'United States',
    language: 'English',
    genres: ['Adventure', 'Drama', 'Sci-Fi']
  },
  {
    title: '3 Idiots',
    description: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently, even as the rest of the world called them "idiots".',
    releaseYear: 2009,
    rating: 8.4,
    category: 'Bollywood',
    posterUrl: 'https://image.tmdb.org/t/p/w300//toztFEd6VWCRbTEu2vpiQY3Cs34.jpg',
    director: 'Rajkumar Hirani',
    writers: ['Rajkumar Hirani', 'Abhijat Joshi'],
    stars: ['Aamir Khan', 'Madhavan', 'Mona Singh'],
    country: 'India',
    language: 'Hindi',
    genres: ['Comedy', 'Drama']
  }
];

const settings = {
  siteTitle: 'CineLooms',
  logoUrl: '/images/logo.png',
  siteDescription: 'Stream your favorite movies online',
  allowedFormats: ['mp4', 'mkv', 'avi'],
  maxFileSize: 2048,
  thumbnailWidth: 300,
  thumbnailHeight: 450,
  autoGenerateThumbnails: true,
  extractMetadata: true
};

// Seed function
const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Movie.deleteMany();
    await Settings.deleteMany();
    
    // Insert users
    const createdUsers = await User.insertMany(users);
    console.log('Users inserted:', createdUsers.length);
    
    // Insert movies
    const createdMovies = await Movie.insertMany(movies);
    console.log('Movies inserted:', createdMovies.length);
    
    // Insert settings
    const createdSettings = await Settings.create(settings);
    console.log('Settings inserted:', createdSettings.siteTitle);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
if (process.argv[2] === '-i') {
  seedData();
}