const Comment = require('../models/Comment');

const getPostComments = async (postId) => {
  const comments = await Comment.find({ post: postId })
    .populate('author', 'name email')
    .sort({ createdAt: -1 });
  return comments;
};

const addComment = async (postId, { content }, authorId) => {
  const comment = await Comment.create({
    content,
    author: authorId,
    post: postId
  });
  await comment.populate('author', 'name email');
  return comment;
};

module.exports = {
  getPostComments,
  addComment
};
