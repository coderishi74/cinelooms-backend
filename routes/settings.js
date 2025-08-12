const express = require('express');
const Settings = require('../models/Settings');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Get site settings
router.get('/', async (req, res) => {
  try {
    // Get the first (and only) settings document
    let settings = await Settings.findOne();
    
    // If no settings exist, create default settings
    if (!settings) {
      settings = new Settings();
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update site settings (admin only)
router.put('/', protect, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    // If no settings exist, create new settings
    if (!settings) {
      settings = new Settings();
    }
    
    // Update settings with request body
    Object.keys(req.body).forEach(key => {
      if (settings.schema.paths[key]) {
        settings[key] = req.body[key];
      }
    });
    
    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;