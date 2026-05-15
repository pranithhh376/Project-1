const express = require('express');
const router = express.Router();
const {
  createThread,
  getThreadsByGame,
  getThreadById,
  addPost,
  deleteThread,
} = require('../controllers/threadController');
const { auth } = require('../middleware/auth');

router.post('/', auth, createThread);
router.get('/game/:gameId', getThreadsByGame);
router.post('/:id/posts', auth, addPost);
router.get('/:id', getThreadById);
router.delete('/:id', auth, deleteThread);

module.exports = router;
