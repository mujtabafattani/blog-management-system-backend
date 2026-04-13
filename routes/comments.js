const express = require('express');
const { auth } = require('../middleware/auth');
const { validate, commentSchema } = require('../middleware/validation');
const commentController = require('../controllers/commentController');

const router = express.Router();

router.get('/:postId/comments', commentController.getPostComments);
router.post('/:postId/comments', auth, validate(commentSchema), commentController.addComment);

module.exports = router;
