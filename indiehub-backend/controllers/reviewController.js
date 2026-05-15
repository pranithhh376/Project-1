const Review = require('../models/Review');
const Game = require('../models/Game');

const createReview = async (req, res) => {
  try {
    const { gameId, rating, title, content } = req.body;

    const review = new Review({
      gameId,
      userId: req.userId,
      rating,
      title,
      content,
    });

    await review.save();

    const allReviews = await Review.find({ gameId });
    const averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    const game = await Game.findById(gameId);
    game.averageRating = Math.round(averageRating * 10) / 10;
    game.totalReviews = allReviews.length;
    // mark the game as recently updated so trending queries pick it up
    game.updatedAt = Date.now();
    await game.save();

    res.status(201).json({
      message: 'Review created successfully',
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReviewsByGame = async (req, res) => {
  try {
    const reviews = await Review.find({ gameId: req.params.gameId })
      .populate('userId', 'name profileImage')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this review' });
    }

    Object.assign(review, req.body);
    await review.save();

    const allReviews = await Review.find({ gameId: review.gameId });
    const averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    const game = await Game.findById(review.gameId);
    game.averageRating = Math.round(averageRating * 10) / 10;
    game.updatedAt = Date.now();
    await game.save();

    res.json({
      message: 'Review updated successfully',
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    const gameId = review.gameId;
    await Review.findByIdAndDelete(req.params.id);

    const allReviews = await Review.find({ gameId });
    let averageRating = 0;
    if (allReviews.length > 0) {
      averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    }

    const game = await Game.findById(gameId);
    game.averageRating = averageRating ? Math.round(averageRating * 10) / 10 : 0;
    game.totalReviews = allReviews.length;
    game.updatedAt = Date.now();
    await game.save();

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getReviewsByGame,
  updateReview,
  deleteReview,
};
