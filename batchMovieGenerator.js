/**
 * Batch Movie Generator
 * Generate multiple movies at once from a list
 * 
 * Usage: node batchMovieGenerator.js
 */

const MovieGenerator = require('./movieGenerator');
const fs = require('fs');
const path = require('path');

// Sample movie names for batch generation
const sampleMovieNames = [
  'The Last Warrior',
  'Dil Ki Awaaz',
  'Midnight Chronicles',
  'Pyaar Ka Rang',
  'The Silent Storm',
  'Khwabon Ka Shehar',
  'Eternal Flames',
  'Raaz-e-Mohabbat',
  'The Final Stand',
  'Zindagi Ek Safar'
];

class BatchMovieGenerator {
  constructor(movieNames = sampleMovieNames) {
    this.movieNames = movieNames;
    this.generatedMovies = [];
  }

  generateAll() {
    console.log('\n🎬 BATCH MOVIE GENERATOR\n');
    console.log('═'.repeat(80));
    console.log(`📊 Generating ${this.movieNames.length} movies...\n`);

    this.movieNames.forEach((movieName, index) => {
      console.log(`\n[${index + 1}/${this.movieNames.length}] Generating: ${movieName}`);
      console.log('─'.repeat(80));

      const generator = new MovieGenerator(movieName);
      const movieData = generator.generate();
      
      // Save individual files
      generator.saveToFile();
      
      // Store for batch export
      this.generatedMovies.push(generator.getDatabaseFormat());
      
      console.log(`✅ ${movieName} - Complete`);
    });

    this.saveBatchFile();
    this.displaySummary();
  }

  saveBatchFile() {
    const outputDir = path.join(__dirname, 'generated-movies');
    const batchFilePath = path.join(outputDir, 'batch_all_movies.json');
    
    fs.writeFileSync(batchFilePath, JSON.stringify(this.generatedMovies, null, 2));
    
    console.log('\n' + '═'.repeat(80));
    console.log(`📦 Batch file saved: ${batchFilePath}`);
    console.log('═'.repeat(80));
  }

  displaySummary() {
    console.log('\n📊 GENERATION SUMMARY\n');
    console.log('═'.repeat(80));
    console.log(`Total Movies Generated: ${this.generatedMovies.length}`);
    console.log(`Output Directory: ${path.join(__dirname, 'generated-movies')}`);
    console.log('\n📁 Files Created:');
    console.log('  • Individual JSON files for each movie');
    console.log('  • Individual database-ready files');
    console.log('  • batch_all_movies.json (combined database import)');
    
    console.log('\n🎭 Genre Distribution:');
    const genreCount = {};
    this.generatedMovies.forEach(movie => {
      movie.genres.forEach(genre => {
        genreCount[genre] = (genreCount[genre] || 0) + 1;
      });
    });
    Object.entries(genreCount).forEach(([genre, count]) => {
      console.log(`  • ${genre}: ${count}`);
    });

    console.log('\n🌐 Language Distribution:');
    const langCount = {};
    this.generatedMovies.forEach(movie => {
      langCount[movie.language] = (langCount[movie.language] || 0) + 1;
    });
    Object.entries(langCount).forEach(([lang, count]) => {
      console.log(`  • ${lang}: ${count}`);
    });

    console.log('\n⭐ Average Rating:');
    const avgRating = (this.generatedMovies.reduce((sum, movie) => sum + movie.rating, 0) / this.generatedMovies.length).toFixed(2);
    console.log(`  ${avgRating}/10`);

    console.log('\n' + '═'.repeat(80));
    console.log('✅ BATCH GENERATION COMPLETE');
    console.log('═'.repeat(80) + '\n');
  }

  // Generate seeder-ready code
  generateSeederCode() {
    const outputDir = path.join(__dirname, 'generated-movies');
    const seederCodePath = path.join(outputDir, 'seeder_code.js');
    
    let code = '// Add this to your seeder.js movies array\n\n';
    code += 'const generatedMovies = [\n';
    
    this.generatedMovies.forEach((movie, index) => {
      code += '  ' + JSON.stringify(movie, null, 2).split('\n').join('\n  ');
      if (index < this.generatedMovies.length - 1) {
        code += ',\n';
      }
    });
    
    code += '\n];\n\n';
    code += '// Usage:\n';
    code += '// const movies = [...existingMovies, ...generatedMovies];\n';
    
    fs.writeFileSync(seederCodePath, code);
    console.log(`\n📝 Seeder code saved: ${seederCodePath}\n`);
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);
  
  if (args.length > 0) {
    // Custom movie list provided
    const movieNames = args;
    const batchGen = new BatchMovieGenerator(movieNames);
    batchGen.generateAll();
    batchGen.generateSeederCode();
  } else {
    // Use sample movies
    console.log('\n💡 TIP: You can provide custom movie names as arguments');
    console.log('Example: node batchMovieGenerator.js "Movie 1" "Movie 2" "Movie 3"\n');
    console.log('Using sample movie names...\n');
    
    const batchGen = new BatchMovieGenerator();
    batchGen.generateAll();
    batchGen.generateSeederCode();
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = BatchMovieGenerator;
