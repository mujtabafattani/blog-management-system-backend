const express = require('express');
const { auth, authorizeRoles } = require('../middleware/auth');
const { validate, postSchema } = require('../middleware/validation');
const postController = require('../controllers/postController');

const router = express.Router();

router.get('/', postController.getAllPosts);
router.get('/my', auth, postController.getMyPosts);
router.get('/:id', postController.getPostById);
router.post('/', auth, authorizeRoles('admin', 'author'), validate(postSchema), postController.createPost);
router.put('/:id', auth, authorizeRoles('admin', 'author'), validate(postSchema), postController.updatePost);
router.delete('/:id', auth, authorizeRoles('admin', 'author'), postController.deletePost);
router.patch('/:id/status', auth, authorizeRoles('admin', 'author'), postController.updatePostStatus);

module.exports = router;
