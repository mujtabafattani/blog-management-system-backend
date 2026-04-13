const postService = require('../services/postService');

const getAllPosts = async (req, res, next) => {
  try {
    const result = await postService.getAllPosts(req.query);
    res.json(result);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

const getMyPosts = async (req, res, next) => {
  try {
    const result = await postService.getMyPosts(req.query, req.user._id);
    res.json(result);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);
    res.json(post);
  } catch (error) {
    next({ statusCode: 404, message: error.message });
  }
};

const createPost = async (req, res, next) => {
  try {
    const post = await postService.createPost(req.body, req.user._id);
    res.status(201).json(post);
  } catch (error) {
    next({ statusCode: 500, message: error.message });
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await postService.updatePost(req.params.id, req.body, req.user);
    res.json(post);
  } catch (error) {
    const statusCode = error.message === 'Access denied' ? 403 : 404;
    next({ statusCode, message: error.message });
  }
};

const deletePost = async (req, res, next) => {
  try {
    await postService.deletePost(req.params.id, req.user);
    res.json({ message: 'Post deleted' });
  } catch (error) {
    const statusCode = error.message === 'Access denied' ? 403 : 404;
    next({ statusCode, message: error.message });
  }
};

const updatePostStatus = async (req, res, next) => {
  try {
    const post = await postService.updatePostStatus(req.params.id, req.body.status, req.user);
    res.json(post);
  } catch (error) {
    const statusCode = error.message === 'Access denied' ? 403 : 404;
    next({ statusCode, message: error.message });
  }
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
