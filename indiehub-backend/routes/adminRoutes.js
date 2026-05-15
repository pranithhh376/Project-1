const express = require('express');
const router = express.Router();
const {
  toggleFeatured,
  getFeaturedGames,
} = require('../controllers/adminController');
const { auth } = require('../middleware/auth');

router.get('/featured-games', getFeaturedGames);
router.post('/games/:id/toggle-featured', auth, toggleFeatured);

module.exports = router;
