# 🎬 Professional Movie Database Writer

A professional tool to generate complete OTT/Netflix-style movie details for your CineLooms platform.

## Features

✅ **Complete Movie Details Generation**
- Movie Title
- Release Year
- Genre (Action / Drama / Thriller etc.)
- Language
- Duration (minutes)
- IMDb-style Rating (out of 10)
- Short Tagline (1 line)
- Full Description (150–200 words, engaging & cinematic)
- Cast (Top 5 actors)
- Director
- Country
- Poster Image Prompt (AI image generation ready)
- Banner / Hero Image Prompt (Landscape 16:9, cinematic)
- Keywords (SEO optimized)

## Usage

### Basic Usage

```bash
node movieGenerator.js "Movie Name"
```

### Examples

```bash
# Generate details for a Bollywood movie
node movieGenerator.js "The Last Warrior"

# Generate details for any movie
node movieGenerator.js "Shadows of Tomorrow"

# Generate details for a regional movie
node movieGenerator.js "Veeran"
```

## Output

The tool generates **two files** in the `generated-movies/` directory:

1. **`movie_name.json`** - Complete formatted movie details
2. **`movie_name_db.json`** - Database-ready format for MongoDB

### Console Output

The tool displays beautifully formatted output in the terminal with all movie details organized in sections:

```
🎬 GENERATING MOVIE DETAILS FOR OTT PLATFORM
════════════════════════════════════════════════════════════════════════════════

📽️  MOVIE TITLE
────────────────────────────────────────────────────────────────────────────────
The Last Warrior

📅  RELEASE YEAR
────────────────────────────────────────────────────────────────────────────────
2024

🎭  GENRE
────────────────────────────────────────────────────────────────────────────────
Action, Thriller

... (and more)
```

## Integration with CineLooms Database

### Option 1: Manual Import

1. Generate movie details:
   ```bash
   node movieGenerator.js "Your Movie Name"
   ```

2. Copy the content from `generated-movies/your_movie_name_db.json`

3. Add it to `seeder.js` in the `movies` array

4. Run the seeder:
   ```bash
   npm run seed
   ```

### Option 2: Direct Database Insert

You can also use the generated data programmatically:

```javascript
const MovieGenerator = require('./movieGenerator');
const Movie = require('./models/Movie');

// Generate movie data
const generator = new MovieGenerator("Your Movie Name");
generator.generate();

// Get database-ready format
const movieData = generator.getDatabaseFormat();

// Insert into database
const newMovie = await Movie.create(movieData);
```

## File Structure

```
/vercel/sandbox/
├── movieGenerator.js          # Main generator script
├── MOVIE_GENERATOR_README.md  # This file
└── generated-movies/          # Output directory (auto-created)
    ├── movie_name.json        # Full formatted details
    └── movie_name_db.json     # Database-ready format
```

## Generated Data Format

### Full Format (`movie_name.json`)
```json
{
  "title": "Movie Name",
  "releaseYear": 2024,
  "genre": "Action, Thriller",
  "language": "Hindi",
  "duration": "145 minutes",
  "rating": "8.2/10",
  "tagline": "A story that will stay with you forever",
  "description": "Full 150-200 word description...",
  "cast": ["Actor 1", "Actor 2", "Actor 3", "Actor 4", "Actor 5"],
  "director": "Director Name",
  "country": "India",
  "posterPrompt": "AI image generation prompt...",
  "bannerPrompt": "AI banner generation prompt...",
  "keywords": "movie name, watch online, stream, full movie..."
}
```

### Database Format (`movie_name_db.json`)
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

## Features

### 🎯 Professional Tone
- OTT platform style content
- Simple English (Indian audience friendly)
- Copyright-safe descriptions
- No illegal streaming mentions

### 🎨 AI Image Prompts
- **Poster Prompt**: Vertical 2:3 ratio, cinematic style
- **Banner Prompt**: Horizontal 16:9 ratio, hero image style
- Ready for AI image generators (DALL-E, Midjourney, Stable Diffusion)

### 🔍 SEO Optimized
- Relevant keywords automatically generated
- Language-specific terms
- Genre-based keywords
- Year and streaming-related terms

### 🌐 Multi-Language Support
Supports multiple Indian and international languages:
- Hindi (Bollywood)
- English (Hollywood)
- Tamil
- Telugu
- Punjabi
- Malayalam
- Bengali

### 🎭 Smart Genre Selection
Automatically selects from:
- Action
- Drama
- Thriller
- Comedy
- Romance
- Sci-Fi
- Horror
- Adventure
- Crime
- Mystery
- Fantasy
- Biography

## Tips

1. **Movie Names**: Use proper capitalization for best results
   ```bash
   ✅ node movieGenerator.js "The Dark Knight"
   ❌ node movieGenerator.js "the dark knight"
   ```

2. **Multiple Words**: Always use quotes for multi-word titles
   ```bash
   ✅ node movieGenerator.js "Mission Impossible"
   ❌ node movieGenerator.js Mission Impossible
   ```

3. **Special Characters**: Avoid special characters in movie names
   ```bash
   ✅ node movieGenerator.js "Fast and Furious 9"
   ❌ node movieGenerator.js "Fast & Furious 9"
   ```

## Customization

You can customize the generator by editing `movieGenerator.js`:

- **Add more genres**: Edit the `genres` array in `generateGenre()`
- **Add more languages**: Edit the `languages` array in `generateLanguage()`
- **Customize descriptions**: Edit the templates in `generateDescription()`
- **Add more actors**: Edit the `actorPools` in `generateCast()`

## Requirements

- Node.js 14 or higher
- No external dependencies (uses only Node.js built-in modules)

## License

MIT License - Part of CineLooms Backend

## Support

For issues or questions, please refer to the main project README or contact the CineLooms Team.

---

**Made with ❤️ for CineLooms - Your Premium Movie Streaming Platform**
