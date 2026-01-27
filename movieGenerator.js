/**
 * Professional Movie Database Writer
 * Generates OTT/Netflix-style complete movie details
 * 
 * Usage: node movieGenerator.js "Movie Name"
 */

const fs = require('fs');
const path = require('path');

// Movie database templates and generators
class MovieGenerator {
  constructor(movieName) {
    this.movieName = movieName;
    this.movieData = {};
  }

  // Generate complete movie details
  generate() {
    console.log('\n🎬 GENERATING MOVIE DETAILS FOR OTT PLATFORM\n');
    console.log('═'.repeat(80));
    
    // Generate basic data first
    this.movieData.title = this.movieName;
    this.movieData.releaseYear = this.generateReleaseYear();
    this.movieData.genre = this.generateGenre();
    this.movieData.language = this.generateLanguage();
    this.movieData.duration = this.generateDuration();
    this.movieData.rating = this.generateRating();
    this.movieData.tagline = this.generateTagline();
    this.movieData.description = this.generateDescription();
    this.movieData.director = this.generateDirector();
    this.movieData.country = this.generateCountry();
    this.movieData.cast = this.generateCast();
    
    // Generate prompts that depend on other data
    this.movieData.posterPrompt = this.generatePosterPrompt();
    this.movieData.bannerPrompt = this.generateBannerPrompt();
    this.movieData.keywords = this.generateKeywords();

    return this.movieData;
  }

  generateReleaseYear() {
    const currentYear = new Date().getFullYear();
    return currentYear - Math.floor(Math.random() * 5); // Last 5 years
  }

  generateGenre() {
    const genres = [
      'Action',
      'Drama',
      'Thriller',
      'Comedy',
      'Romance',
      'Sci-Fi',
      'Horror',
      'Adventure',
      'Crime',
      'Mystery',
      'Fantasy',
      'Biography'
    ];
    
    // Return 1-3 genres
    const numGenres = Math.floor(Math.random() * 2) + 1;
    const selectedGenres = [];
    
    for (let i = 0; i < numGenres; i++) {
      const genre = genres[Math.floor(Math.random() * genres.length)];
      if (!selectedGenres.includes(genre)) {
        selectedGenres.push(genre);
      }
    }
    
    return selectedGenres.join(', ');
  }

  generateLanguage() {
    const languages = ['Hindi', 'English', 'Tamil', 'Telugu', 'Punjabi', 'Malayalam', 'Bengali'];
    return languages[Math.floor(Math.random() * languages.length)];
  }

  generateDuration() {
    const minutes = 90 + Math.floor(Math.random() * 90); // 90-180 minutes
    return `${minutes} minutes`;
  }

  generateRating() {
    const rating = (6.5 + Math.random() * 3).toFixed(1); // 6.5-9.5
    return `${rating}/10`;
  }

  generateTagline() {
    const taglines = [
      `Experience the journey of ${this.movieName}`,
      `A story that will stay with you forever`,
      `Where destiny meets courage`,
      `Every moment counts in this thrilling adventure`,
      `A tale of passion, power, and redemption`,
      `The ultimate battle between good and evil`,
      `Love, loss, and everything in between`,
      `When the stakes are high, heroes rise`,
      `A cinematic masterpiece you can't miss`,
      `The story that changed everything`
    ];
    
    return taglines[Math.floor(Math.random() * taglines.length)];
  }

  generateDescription() {
    const templates = [
      `${this.movieName} is a gripping tale that takes viewers on an unforgettable journey through the complexities of human emotion and resilience. Set against a backdrop of stunning visuals and powerful performances, this film explores themes of courage, sacrifice, and redemption. The narrative weaves together multiple storylines, each revealing deeper layers of the protagonist's struggle against overwhelming odds. With breathtaking cinematography and a soul-stirring musical score, the film captures the essence of what it means to fight for what you believe in. The director masterfully balances intense action sequences with moments of profound emotional depth, creating a viewing experience that resonates long after the credits roll. This is not just a movie; it's an experience that challenges perspectives and touches hearts.`,
      
      `In ${this.movieName}, audiences are transported into a world where nothing is as it seems. This compelling narrative follows the journey of extraordinary characters facing extraordinary circumstances. The film brilliantly combines edge-of-your-seat suspense with heartfelt moments that showcase the power of human connection. Through stunning visual storytelling and exceptional performances from a talented ensemble cast, the movie explores universal themes of love, betrayal, and the quest for justice. Each scene is meticulously crafted to draw viewers deeper into the story, building tension and emotion with every passing moment. The screenplay delivers sharp dialogue and unexpected twists that keep audiences engaged from start to finish. This cinematic gem stands as a testament to the power of great storytelling.`,
      
      `${this.movieName} delivers a powerful cinematic experience that combines stellar performances with a gripping storyline. The film takes viewers on an emotional rollercoaster, exploring the depths of human nature and the choices that define us. Set in a richly detailed world, the narrative unfolds with precision and passion, revealing layers of complexity in both plot and character development. The director's vision shines through in every frame, supported by outstanding cinematography that captures both intimate moments and grand spectacles. With a perfect blend of drama, action, and emotional resonance, this film speaks to audiences across all demographics. The musical score enhances every scene, elevating the viewing experience to new heights. This is essential viewing for anyone who appreciates quality cinema.`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
  }

  generateCast() {
    const actorPools = {
      Hindi: ['Rajkummar Rao', 'Ayushmann Khurrana', 'Vicky Kaushal', 'Taapsee Pannu', 'Bhumi Pednekar'],
      English: ['Chris Evans', 'Emma Stone', 'Michael B. Jordan', 'Zendaya', 'Oscar Isaac'],
      Tamil: ['Vijay Sethupathi', 'Nayanthara', 'Sivakarthikeyan', 'Samantha Ruth Prabhu', 'Karthi'],
      Telugu: ['Nani', 'Rashmika Mandanna', 'Vijay Deverakonda', 'Samantha Ruth Prabhu', 'Allu Arjun'],
      Punjabi: ['Diljit Dosanjh', 'Sonam Bajwa', 'Ammy Virk', 'Neeru Bajwa', 'Gippy Grewal']
    };
    
    const defaultPool = ['Arjun Sharma', 'Priya Malhotra', 'Kabir Singh', 'Ananya Verma', 'Rohan Kapoor'];
    const pool = actorPools[this.movieData.language] || defaultPool;
    
    return pool.slice(0, 5);
  }

  generateDirector() {
    const directors = [
      'Anurag Kashyap',
      'Zoya Akhtar',
      'Vikramaditya Motwane',
      'Neeraj Pandey',
      'Shoojit Sircar',
      'Rajkumar Hirani',
      'Sriram Raghavan',
      'Amit Sharma',
      'Meghna Gulzar',
      'Abhishek Chaubey'
    ];
    
    return directors[Math.floor(Math.random() * directors.length)];
  }

  generateCountry() {
    const countryMap = {
      Hindi: 'India',
      Tamil: 'India',
      Telugu: 'India',
      Punjabi: 'India',
      Malayalam: 'India',
      Bengali: 'India',
      English: 'United States'
    };
    
    return countryMap[this.movieData.language] || 'India';
  }

  generatePosterPrompt() {
    return `Create a cinematic movie poster for "${this.movieName}". The poster should feature dramatic lighting with a ${this.movieData.genre.toLowerCase()} theme. Include the main character in a heroic pose against a moody, atmospheric background. Use bold typography for the title at the bottom. Color palette: deep blues, oranges, and blacks. Style: modern OTT platform aesthetic, professional grade, high contrast, 2:3 aspect ratio, vertical orientation.`;
  }

  generateBannerPrompt() {
    return `Design a wide cinematic banner image for "${this.movieName}" in 16:9 landscape format. Show an epic, atmospheric scene that captures the essence of ${this.movieData.genre.toLowerCase()}. Include dramatic sky, rich environmental details, and cinematic color grading. The composition should be suitable for a Netflix/OTT hero banner - visually striking, high production value, with space for text overlay on the left third. Photorealistic, cinematic lighting, ultra-wide shot.`;
  }

  generateKeywords() {
    const baseKeywords = [
      this.movieName.toLowerCase(),
      'watch online',
      'stream',
      'full movie',
      this.movieData.language.toLowerCase(),
      'latest movie',
      this.movieData.releaseYear.toString()
    ];
    
    const genreKeywords = this.movieData.genre.toLowerCase().split(', ');
    
    return [...baseKeywords, ...genreKeywords].join(', ');
  }

  // Display formatted output
  displayOutput() {
    console.log('\n📽️  MOVIE TITLE');
    console.log('─'.repeat(80));
    console.log(this.movieData.title);
    
    console.log('\n📅  RELEASE YEAR');
    console.log('─'.repeat(80));
    console.log(this.movieData.releaseYear);
    
    console.log('\n🎭  GENRE');
    console.log('─'.repeat(80));
    console.log(this.movieData.genre);
    
    console.log('\n🗣️  LANGUAGE');
    console.log('─'.repeat(80));
    console.log(this.movieData.language);
    
    console.log('\n⏱️  DURATION');
    console.log('─'.repeat(80));
    console.log(this.movieData.duration);
    
    console.log('\n⭐  IMDb-STYLE RATING');
    console.log('─'.repeat(80));
    console.log(this.movieData.rating);
    
    console.log('\n💬  TAGLINE');
    console.log('─'.repeat(80));
    console.log(this.movieData.tagline);
    
    console.log('\n📖  FULL DESCRIPTION');
    console.log('─'.repeat(80));
    console.log(this.formatText(this.movieData.description, 80));
    
    console.log('\n👥  CAST (Top 5 Actors)');
    console.log('─'.repeat(80));
    this.movieData.cast.forEach((actor, index) => {
      console.log(`${index + 1}. ${actor}`);
    });
    
    console.log('\n🎬  DIRECTOR');
    console.log('─'.repeat(80));
    console.log(this.movieData.director);
    
    console.log('\n🌍  COUNTRY');
    console.log('─'.repeat(80));
    console.log(this.movieData.country);
    
    console.log('\n🖼️  POSTER IMAGE PROMPT (AI Generation)');
    console.log('─'.repeat(80));
    console.log(this.formatText(this.movieData.posterPrompt, 80));
    
    console.log('\n🎨  BANNER / HERO IMAGE PROMPT (16:9 Landscape)');
    console.log('─'.repeat(80));
    console.log(this.formatText(this.movieData.bannerPrompt, 80));
    
    console.log('\n🔍  KEYWORDS (SEO)');
    console.log('─'.repeat(80));
    console.log(this.movieData.keywords);
    
    console.log('\n' + '═'.repeat(80));
    console.log('✅ MOVIE DETAILS GENERATED SUCCESSFULLY');
    console.log('═'.repeat(80) + '\n');
  }

  // Format text to fit within specified width
  formatText(text, width) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    
    words.forEach(word => {
      if ((currentLine + word).length <= width) {
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    });
    
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines.join('\n');
  }

  // Save to JSON file
  saveToFile(filename = null) {
    const outputDir = path.join(__dirname, 'generated-movies');
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const safeFileName = filename || this.movieName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const filePath = path.join(outputDir, `${safeFileName}.json`);
    
    fs.writeFileSync(filePath, JSON.stringify(this.movieData, null, 2));
    
    console.log(`\n💾 Movie data saved to: ${filePath}\n`);
    return filePath;
  }

  // Export for database seeding
  getDatabaseFormat() {
    return {
      title: this.movieData.title,
      description: this.movieData.description,
      releaseYear: this.movieData.releaseYear,
      rating: parseFloat(this.movieData.rating.split('/')[0]),
      category: this.getCategoryFromLanguage(this.movieData.language),
      posterUrl: '', // To be filled with actual image URL
      trailerUrl: '',
      videoUrl: '',
      duration: this.movieData.duration,
      director: this.movieData.director,
      writers: [this.movieData.director], // Simplified
      stars: this.movieData.cast,
      country: this.movieData.country,
      language: this.movieData.language,
      genres: this.movieData.genre.split(', ')
    };
  }

  getCategoryFromLanguage(language) {
    const categoryMap = {
      'Hindi': 'Bollywood',
      'English': 'Hollywood',
      'Tamil': 'Tamil',
      'Telugu': 'Telugu',
      'Punjabi': 'Punjabi',
      'Malayalam': 'Dual Audio',
      'Bengali': 'Dual Audio'
    };
    
    return categoryMap[language] || 'Dual Audio';
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('\n❌ ERROR: Please provide a movie name\n');
    console.log('Usage: node movieGenerator.js "Movie Name"\n');
    console.log('Example: node movieGenerator.js "The Last Warrior"\n');
    process.exit(1);
  }
  
  const movieName = args.join(' ');
  
  const generator = new MovieGenerator(movieName);
  generator.generate();
  generator.displayOutput();
  generator.saveToFile();
  
  // Also save database-ready format
  const dbFormat = generator.getDatabaseFormat();
  const dbFilePath = path.join(__dirname, 'generated-movies', `${movieName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_db.json`);
  fs.writeFileSync(dbFilePath, JSON.stringify(dbFormat, null, 2));
  console.log(`📊 Database-ready format saved to: ${dbFilePath}\n`);
}

// Run if called directly
if (require.main === module) {
  main();
}

// Export for use as module
module.exports = MovieGenerator;
