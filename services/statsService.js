const Post = require('../models/Post');
const User = require('../models/User');
const Comment = require('../models/Comment');

const getPostStats = async () => {
  const totalPosts = await Post.countDocuments();
  const publishedPosts = await Post.countDocuments({ status: 'published' });
  const draftPosts = await Post.countDocuments({ status: 'draft' });

  const topAuthors = await Post.aggregate([
    { $group: { _id: '$author', postCount: { $sum: 1 } } },
    { $sort: { postCount: -1 } },
    { $limit: 5 },
    { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'author' } },
    { $unwind: '$author' },
    { $project: { name: '$author.name', email: '$author.email', postCount: 1 } }
  ]);

  return {
    totalPosts,
    publishedPosts,
    draftPosts,
    topAuthors
  };
};

module.exports = {
  getPostStats
};
