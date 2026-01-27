# CineLooms Backend

This is the backend API for the CineLooms movie streaming template. It provides RESTful endpoints for user authentication, movie management, user management, and site settings.

## Features

- User authentication (registration, login, JWT tokens)
- Movie CRUD operations with filtering and sorting
- User management (admin only)
- Site settings management (admin only)
- Role-based access control (user, moderator, admin)
- MongoDB database integration
- **🎬 Professional Movie Database Generator** - Generate OTT/Netflix-style movie details

## Technology Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Bcrypt.js** - Password hashing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4 or higher)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/cinelooms.git
   ```

2. Navigate to the backend directory:
   ```bash
   cd cinelooms/backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

5. Update the `.env` file with your configuration:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/cinelooms
   JWT_SECRET=your_jwt_secret_here
   ```

## Usage

1. Start the MongoDB server:
   ```bash
   mongod
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

3. The API will be available at `http://localhost:5000`

## 🎬 Movie Generator

Generate professional OTT/Netflix-style movie details for your database.

### Quick Start

```bash
# Generate a single movie
node movieGenerator.js "Movie Name"

# Generate multiple movies
node batchMovieGenerator.js "Movie 1" "Movie 2" "Movie 3"

# Using npm scripts
npm run generate:movie "Movie Name"
npm run generate:batch
```

### Documentation

- **Quick Start:** [QUICK_START.md](QUICK_START.md)
- **Complete Guide:** [MOVIE_GENERATOR_README.md](MOVIE_GENERATOR_README.md)
- **Usage Examples:** [USAGE_EXAMPLES.md](USAGE_EXAMPLES.md)
- **Summary:** [MOVIE_GENERATOR_SUMMARY.md](MOVIE_GENERATOR_SUMMARY.md)

### Features

✅ Complete movie details (title, year, genre, cast, director, etc.)  
✅ Multi-language support (Hindi, English, Tamil, Telugu, Punjabi, etc.)  
✅ AI image prompts for posters and banners  
✅ SEO-optimized keywords  
✅ Database-ready export formats  
✅ Batch processing with statistics  

See [MOVIE_GENERATOR_README.md](MOVIE_GENERATOR_README.md) for complete documentation.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires authentication)

### Movies
- `GET /api/movies` - Get all movies (with filtering and sorting)
- `GET /api/movies/:id` - Get movie by ID
- `POST /api/movies` - Create a new movie (moderator/admin only)
- `PUT /api/movies/:id` - Update movie (moderator/admin only)
- `DELETE /api/movies/:id` - Delete movie (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `PUT /api/users/profile/:id` - Update user profile (user can update their own)

### Settings
- `GET /api/settings` - Get site settings
- `PUT /api/settings` - Update site settings (admin only)

## Role-Based Access Control

- **User**: Can view movies and update their own profile
- **Moderator**: Can do everything a user can do, plus create and update movies
- **Admin**: Can do everything a moderator can do, plus manage users and settings

## Environment Variables

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token signing

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature-name`
3. Make your changes and commit them: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Create a pull request

## License

This project is licensed under the MIT License.