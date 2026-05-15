const Game = require('../models/Game');
const Review = require('../models/Review');
const { getSteamGameData } = require('../services/steamApi');

const createGame = async (req, res) => {
  try {
    const { title, description, genres, storeLinks, steamAppId, screenshots, trailer } = req.body;

    let gameData = {
      title,
      description,
      genres,
      storeLinks,
      screenshots,
      trailer,
      developerId: req.userId,
    };

    if (steamAppId) {
      const steamData = await getSteamGameData(steamAppId);
      gameData = { ...gameData, ...steamData, steamAppId };
    }

    const game = new Game(gameData);
    await game.save();

    res.status(201).json({
      message: 'Game created successfully',
      game,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGames = async (req, res) => {
  try {
    const { genre, search, featured, trending } = req.query;

    let filter = {};

    if (genre) {
      filter.genres = { $in: [genre] };
    }

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    // When requesting trending games we only care about popularity,
    // not the arbitrary `updatedAt` field which previously meant
    // nothing unless a developer manually edited the game.  Instead
    // we sort by `totalReviews` and keep an optional minimum threshold
    // so that empty results don't show up in production.
    if (trending === 'true') {
      // optionally show only games that have at least one review
      filter.totalReviews = { $gt: 0 };
    }

    // build the query so we can apply sorting/limits on the database
    let query = Game.find(filter).populate('developerId', 'name email');

    if (trending === 'true') {
      query = query.sort({ totalReviews: -1 }).limit(10);
    }

    const games = await query;

    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id).populate('developerId', 'name email');

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    const reviews = await Review.find({ gameId: req.params.id }).populate('userId', 'name profileImage');

    res.json({ game, reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    if (game.developerId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this game' });
    }

    Object.assign(game, req.body);
    game.updatedAt = Date.now();
    await game.save();

    res.json({
      message: 'Game updated successfully',
      game,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    if (game.developerId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this game' });
    }

    await Game.findByIdAndDelete(req.params.id);

    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUpcoming = async (req, res) => {
  try {
    const games = await Game.find()
      .sort({ releaseDate: 1 })
      .limit(10)
      .populate('developerId', 'name email');

    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGame,
  getGames,
  getGameById,
  updateGame,
  deleteGame,
  getUpcoming,
};
