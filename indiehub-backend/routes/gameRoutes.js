const express = require('express');
const router = express.Router();
const {
  createGame,
  getGames,
  getGameById,
  updateGame,
  deleteGame,
  getUpcoming,
} = require('../controllers/gameController');
const { auth, developerAuth } = require('../middleware/auth');

router.post('/', auth, developerAuth, createGame);
router.get('/upcoming', getUpcoming);
router.get('/', getGames);
router.get('/:id', getGameById);
router.put('/:id', auth, developerAuth, updateGame);
router.delete('/:id', auth, developerAuth, deleteGame);

module.exports = router;
