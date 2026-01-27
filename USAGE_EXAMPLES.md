# 📚 Usage Examples - Movie Generator

## Table of Contents
1. [Single Movie Generation](#single-movie-generation)
2. [Batch Movie Generation](#batch-movie-generation)
3. [Integration Examples](#integration-examples)
4. [Advanced Usage](#advanced-usage)

---

## Single Movie Generation

### Example 1: Bollywood Movie

```bash
node movieGenerator.js "Dil Se Dil Tak"
```

**Output:**
- `generated-movies/dil_se_dil_tak.json` - Full details
- `generated-movies/dil_se_dil_tak_db.json` - Database format

### Example 2: Hollywood Movie

```bash
node movieGenerator.js "The Dark Horizon"
```

### Example 3: Regional Movie

```bash
node movieGenerator.js "Veeran Ka Badla"
```

### Using NPM Scripts

```bash
npm run generate:movie "Your Movie Name"
```

---

## Batch Movie Generation

### Example 1: Using Sample Movies

```bash
node batchMovieGenerator.js
```

This generates 10 sample movies with diverse genres and languages.

### Example 2: Custom Movie List

```bash
node batchMovieGenerator.js "Movie 1" "Movie 2" "Movie 3"
```

**Example:**
```bash
node batchMovieGenerator.js "Veer Ka Badla" "Love in Mumbai" "The Final Mission"
```

### Example 3: Large Batch

```bash
node batchMovieGenerator.js \
  "Zindagi Ek Safar" \
  "The Last Stand" \
  "Pyaar Ka Rang" \
  "Midnight Chronicles" \
  "Dil Ki Awaaz" \
  "Shadows of Tomorrow" \
  "Raaz-e-Mohabbat" \
  "The Silent Storm" \
  "Khwabon Ka Shehar" \
  "Eternal Flames"
```

### Using NPM Scripts

```bash
npm run generate:batch
```

---

## Integration Examples

### Example 1: Add to Seeder

1. **Generate movies:**
   ```bash
   node batchMovieGenerator.js "Movie 1" "Movie 2" "Movie 3"
   ```

2. **Open generated seeder code:**
   ```bash
   cat generated-movies/seeder_code.js
   ```

3. **Copy and paste into `seeder.js`:**
   ```javascript
   // In seeder.js
   const movies = [
     // ... existing movies
     ...generatedMovies  // Add generated movies
   ];
   ```

4. **Run seeder:**
   ```bash
   npm run seed
   ```

### Example 2: Direct Database Insert

```javascript
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const movieData = require('./generated-movies/movie_name_db.json');

// Connect to database
mongoose.connect(process.env.MONGODB_URI);

// Insert movie
async function addMovie() {
  try {
    const newMovie = await Movie.create(movieData);
    console.log('Movie added:', newMovie.title);
  } catch (error) {
    console.error('Error:', error);
  }
}

addMovie();
```

### Example 3: Bulk Import from Batch

```javascript
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const batchMovies = require('./generated-movies/batch_all_movies.json');

mongoose.connect(process.env.MONGODB_URI);

async function bulkImport() {
  try {
    const result = await Movie.insertMany(batchMovies);
    console.log(`${result.length} movies imported successfully`);
  } catch (error) {
    console.error('Error:', error);
  }
}

bulkImport();
```

---

## Advanced Usage

### Example 1: Programmatic Generation

```javascript
const MovieGenerator = require('./movieGenerator');

// Generate a single movie
const generator = new MovieGenerator("My Awesome Movie");
const movieData = generator.generate();

// Display in console
generator.displayOutput();

// Save to file
generator.saveToFile();

// Get database format
const dbFormat = generator.getDatabaseFormat();
console.log(dbFormat);
```

### Example 2: Custom Batch with Filtering

```javascript
const BatchMovieGenerator = require('./batchMovieGenerator');

const movieNames = [
  'Action Movie 1',
  'Drama Movie 1',
  'Comedy Movie 1'
];

const batchGen = new BatchMovieGenerator(movieNames);
batchGen.generateAll();
batchGen.generateSeederCode();
```

### Example 3: API Endpoint for Movie Generation

```javascript
// In your Express app
const MovieGenerator = require('./movieGenerator');

app.post('/api/generate-movie', async (req, res) => {
  try {
    const { movieName } = req.body;
    
    const generator = new MovieGenerator(movieName);
    const movieData = generator.generate();
    const dbFormat = generator.getDatabaseFormat();
    
    // Save to database
    const newMovie = await Movie.create(dbFormat);
    
    res.json({
      success: true,
      movie: newMovie
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
```

### Example 4: Generate with Custom Data

```javascript
const MovieGenerator = require('./movieGenerator');

class CustomMovieGenerator extends MovieGenerator {
  // Override methods for custom behavior
  generateGenre() {
    return 'Action, Thriller'; // Force specific genre
  }
  
  generateLanguage() {
    return 'Hindi'; // Force specific language
  }
}

const customGen = new CustomMovieGenerator("My Custom Movie");
customGen.generate();
customGen.displayOutput();
```

---

## Real-World Scenarios

### Scenario 1: Populate New Database

```bash
# Generate 20 diverse movies
node batchMovieGenerator.js \
  "The Last Warrior" "Dil Ki Awaaz" "Midnight Chronicles" \
  "Pyaar Ka Rang" "The Silent Storm" "Khwabon Ka Shehar" \
  "Eternal Flames" "Raaz-e-Mohabbat" "The Final Stand" \
  "Zindagi Ek Safar" "Shadows of Tomorrow" "Veer Ka Badla" \
  "Love in Mumbai" "The Dark Horizon" "Sapno Ki Udaan" \
  "Thunder Strike" "Dil Se Pyaar" "The Last Mission" \
  "Khiladi Returns" "Romantic Nights"

# Import to database
npm run seed
```

### Scenario 2: Weekly Content Update

```bash
# Generate this week's movies
node batchMovieGenerator.js \
  "This Week Movie 1" \
  "This Week Movie 2" \
  "This Week Movie 3"

# Review generated files
ls -la generated-movies/

# Import to database
# (Use seeder or direct import)
```

### Scenario 3: Category-Specific Generation

```bash
# Action movies
node batchMovieGenerator.js \
  "The Ultimate Fighter" \
  "Mission Impossible Returns" \
  "The Last Stand"

# Romance movies
node batchMovieGenerator.js \
  "Love in Paris" \
  "Dil Se Dil Tak" \
  "Pyaar Ka Safar"

# Horror movies
node batchMovieGenerator.js \
  "The Haunting" \
  "Midnight Terror" \
  "Shadows of Fear"
```

---

## Output Structure

### Generated Files

```
generated-movies/
├── movie_name.json              # Full formatted details
├── movie_name_db.json           # Database-ready format
├── batch_all_movies.json        # Combined batch export
└── seeder_code.js               # Ready-to-use seeder code
```

### JSON Structure (Full Format)

```json
{
  "title": "Movie Name",
  "releaseYear": 2024,
  "genre": "Action, Thriller",
  "language": "Hindi",
  "duration": "145 minutes",
  "rating": "8.2/10",
  "tagline": "One-line tagline",
  "description": "150-200 word description...",
  "cast": ["Actor 1", "Actor 2", "Actor 3", "Actor 4", "Actor 5"],
  "director": "Director Name",
  "country": "India",
  "posterPrompt": "AI image generation prompt...",
  "bannerPrompt": "AI banner generation prompt...",
  "keywords": "seo, keywords, here"
}
```

### JSON Structure (Database Format)

```json
{
  "title": "Movie Name",
  "description": "Full description...",
  "releaseYear": 2024,
  "rating": 8.2,
  "category": "Bollywood",
  "posterUrl": "",
  "trailerUrl": "",
  "videoUrl": "",
  "duration": "145 minutes",
  "director": "Director Name",
  "writers": ["Director Name"],
  "stars": ["Actor 1", "Actor 2", "Actor 3", "Actor 4", "Actor 5"],
  "country": "India",
  "language": "Hindi",
  "genres": ["Action", "Thriller"]
}
```

---

## Tips & Best Practices

### ✅ DO:
- Use quotes for multi-word movie names
- Use proper capitalization
- Generate in batches for efficiency
- Review generated data before importing
- Customize actor pools for authenticity

### ❌ DON'T:
- Use special characters in movie names
- Generate without quotes for multi-word titles
- Import without reviewing data
- Forget to backup database before bulk import

---

## Troubleshooting

### Issue: "Cannot find module"
**Solution:** Make sure you're in the project root directory
```bash
cd /vercel/sandbox
node movieGenerator.js "Movie Name"
```

### Issue: "Permission denied"
**Solution:** Check file permissions
```bash
chmod +x movieGenerator.js
chmod +x batchMovieGenerator.js
```

### Issue: Generated files not found
**Solution:** Check the generated-movies directory
```bash
ls -la generated-movies/
```

---

**Made with ❤️ for CineLooms**
