const Game = require('../models/Game');

const toggleFeatured = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    game.isFeatured = !game.isFeatured;
    await game.save();

    res.json({
      message: 'Game featured status updated',
      game,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFeaturedGames = async (req, res) => {
  try {
    const games = await Game.find({ isFeatured: true })
      .populate('developerId', 'name email')
      .limit(5);

    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  toggleFeatured,
  getFeaturedGames,
};
