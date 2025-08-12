const express = require('express');
const Movie = require('../models/Movie');
const { protect, admin, moderator } = require('../middleware/auth');

const router = express.Router();

// Get all movies
router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let filter = {};

    // Apply category filter
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Apply search filter
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Apply sorting
    let sortOption = {};
    switch (sort) {
      case 'latest':
        sortOption = { uploadDate: -1 };
        break;
      case 'popular':
        sortOption = { views: -1 };
        break;
      case 'rating':
        sortOption = { rating: -1 };
        break;
      case 'year':
        sortOption = { releaseYear: -1 };
        break;
      default:
        sortOption = { uploadDate: -1 };
    }

    const movies = await Movie.find(filter).sort(sortOption);
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get movie by ID
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      // Increment view count
      movie.views += 1;
      await movie.save();

      res.json(movie);
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create movie (admin/moderator only)
router.post('/', protect, moderator, async (req, res) => {
  try {
    const movie = new Movie(req.body);
    const createdMovie = await movie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update movie (admin/moderator only)
router.put('/:id', protect, moderator, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      Object.keys(req.body).forEach(key => {
        movie[key] = req.body[key];
      });

      const updatedMovie = await movie.save();
      res.json(updatedMovie);
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete movie (admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      await movie.remove();
      res.json({ message: 'Movie removed' });
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;