const commentService = require('../services/commentService');

const getPostComments = async (req, res, next) => {
  try {
    const comments = await commentService.getPostComments(req.params.postId);
    res.json(comments);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

const addComment = async (req, res, next) => {
  try {
    const comment = await commentService.addComment(req.params.postId, req.body, req.user._id);

    // Emit socket event for real-time update
    const io = req.app.get('io');
    io.to(`post-${req.params.postId}`).emit('new-comment', comment);

    res.status(201).json(comment);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

module.exports = {
  getPostComments,
  addComment
};
