const Post = require('../models/Post');

const getAllPosts = async ({ search, status, page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' }) => {
  const skip = (page - 1) * limit;

  let query = {};
  // Only filter by status if it's explicitly provided and not empty string
  if (status && status !== '') {
    query.status = status;
  }
  if (search) {
    query.$text = { $search: search };
  }

  const posts = await Post.find(query)
    .populate('author', 'name email')
    .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
    .limit(parseInt(limit))
    .skip(skip);

  const total = await Post.countDocuments(query);
  const totalPages = Math.ceil(total / limit);

  return {
    posts,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalPosts: total,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
};

const getMyPosts = async ({ page = 1, limit = 10, status }, userId) => {
  const skip = (page - 1) * limit;

  const query = { author: userId };
  if (status) query.status = status;

  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .limit(parseInt(limit))
    .skip(skip);

  const total = await Post.countDocuments(query);
  const totalPages = Math.ceil(total / limit);

  return {
    posts,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalPosts: total,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
};

const getPostById = async (id) => {
  const post = await Post.findById(id).populate('author', 'name email');
  if (!post) {
    throw new Error('Post not found');
  }
  return post;
};

const createPost = async (postData, authorId) => {
  const post = await Post.create({
    ...postData,
    author: authorId
  });
  await post.populate('author', 'name email');
  return post;
};

const updatePost = async (id, postData, user) => {
  const post = await Post.findById(id);
  if (!post) {
    throw new Error('Post not found');
  }

  if (user.role !== 'admin' && post.author.toString() !== user._id.toString()) {
    throw new Error('Access denied');
  }

  Object.assign(post, postData);
  await post.save();
  await post.populate('author', 'name email');
  return post;
};

const deletePost = async (id, user) => {
  const post = await Post.findById(id);
  if (!post) {
    throw new Error('Post not found');
  }

  if (user.role !== 'admin' && post.author.toString() !== user._id.toString()) {
    throw new Error('Access denied');
  }

  await Post.findByIdAndDelete(id);
};

const updatePostStatus = async (id, status, user) => {
  const post = await Post.findById(id);
  if (!post) {
    throw new Error('Post not found');
  }

  if (user.role !== 'admin' && post.author.toString() !== user._id.toString()) {
    throw new Error('Access denied');
  }

  post.status = status;
  await post.save();
  await post.populate('author', 'name email');
  return post;
};

module.exports = {
  getAllPosts,
  getMyPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  updatePostStatus
};
