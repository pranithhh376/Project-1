const Thread = require('../models/Thread');

const createThread = async (req, res) => {
  try {
    const { title, gameId, content } = req.body;

    const thread = new Thread({
      title,
      gameId,
      creatorId: req.userId,
      posts: [
        {
          content,
          userId: req.userId,
        },
      ],
    });

    await thread.save();
    await thread.populate([
      { path: 'creatorId', select: 'name profileImage' },
      { path: 'posts.userId', select: 'name profileImage' },
    ]);

    res.status(201).json({
      message: 'Thread created successfully',
      thread,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getThreadsByGame = async (req, res) => {
  try {
    const threads = await Thread.find({ gameId: req.params.gameId })
      .populate('creatorId', 'name profileImage')
      .populate('posts.userId', 'name profileImage')
      .sort({ createdAt: -1 });

    res.json(threads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getThreadById = async (req, res) => {
  try {
    const thread = await Thread.findById(req.params.id)
      .populate('creatorId', 'name profileImage')
      .populate('posts.userId', 'name profileImage');

    if (!thread) {
      return res.status(404).json({ message: 'Thread not found' });
    }

    res.json(thread);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addPost = async (req, res) => {
  try {
    const { content } = req.body;

    const thread = await Thread.findById(req.params.id);

    if (!thread) {
      return res.status(404).json({ message: 'Thread not found' });
    }

    thread.posts.push({
      content,
      userId: req.userId,
    });

    thread.updatedAt = Date.now();
    await thread.save();

    await thread.populate([
      { path: 'creatorId', select: 'name profileImage' },
      { path: 'posts.userId', select: 'name profileImage' },
    ]);

    res.status(201).json({
      message: 'Post added successfully',
      thread,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteThread = async (req, res) => {
  try {
    const thread = await Thread.findById(req.params.id);

    if (!thread) {
      return res.status(404).json({ message: 'Thread not found' });
    }

    if (thread.creatorId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this thread' });
    }

    await Thread.findByIdAndDelete(req.params.id);

    res.json({ message: 'Thread deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createThread,
  getThreadsByGame,
  getThreadById,
  addPost,
  deleteThread,
};
