const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviewsByGame,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');
const { auth } = require('../middleware/auth');

router.post('/', auth, createReview);
router.get('/game/:gameId', getReviewsByGame);
router.put('/:id', auth, updateReview);
router.delete('/:id', auth, deleteReview);

module.exports = router;
