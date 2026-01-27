# 🚀 Quick Start Guide - Movie Generator

## Generate a Single Movie

```bash
node movieGenerator.js "Your Movie Name"
```

### Examples:

```bash
# Bollywood movie
node movieGenerator.js "Dil Se Dil Tak"

# Hollywood movie
node movieGenerator.js "The Dark Horizon"

# Regional movie
node movieGenerator.js "Veeran Ka Badla"
```

## Generate Multiple Movies (Batch)

```bash
# Use sample movies
node batchMovieGenerator.js

# Custom movie list
node batchMovieGenerator.js "Movie 1" "Movie 2" "Movie 3"
```

## Output Files

All generated files are saved in `generated-movies/` directory:

- `movie_name.json` - Full formatted details
- `movie_name_db.json` - Database-ready format
- `batch_all_movies.json` - Combined batch export

## Add to Database

### Method 1: Using Seeder

1. Generate movies:
   ```bash
   node batchMovieGenerator.js
   ```

2. Copy content from `generated-movies/seeder_code.js`

3. Add to `seeder.js` movies array

4. Run seeder:
   ```bash
   npm run seed
   ```

### Method 2: Direct Import

```javascript
const Movie = require('./models/Movie');
const movieData = require('./generated-movies/movie_name_db.json');

await Movie.create(movieData);
```

## What You Get

✅ **Movie Title** - Professional formatting  
✅ **Release Year** - Realistic (2021-2026)  
✅ **Genre** - Action, Drama, Thriller, etc.  
✅ **Language** - Hindi, English, Tamil, Telugu, Punjabi  
✅ **Duration** - 90-180 minutes  
✅ **IMDb Rating** - 6.5-9.5/10  
✅ **Tagline** - Catchy one-liner  
✅ **Description** - 150-200 words, cinematic  
✅ **Cast** - Top 5 actors (language-appropriate)  
✅ **Director** - Professional Indian directors  
✅ **Country** - Based on language  
✅ **Poster Prompt** - AI image generation ready  
✅ **Banner Prompt** - 16:9 hero image  
✅ **Keywords** - SEO optimized  

## Tips

1. **Use Quotes** for multi-word titles:
   ```bash
   ✅ node movieGenerator.js "Fast and Furious"
   ❌ node movieGenerator.js Fast and Furious
   ```

2. **Proper Capitalization** for best results:
   ```bash
   ✅ "The Dark Knight"
   ❌ "the dark knight"
   ```

3. **Avoid Special Characters**:
   ```bash
   ✅ "Fast and Furious 9"
   ❌ "Fast & Furious 9"
   ```

## Need Help?

See full documentation: `MOVIE_GENERATOR_README.md`

---

**Made for CineLooms - Your Premium Movie Streaming Platform**
