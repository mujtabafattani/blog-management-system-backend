const express = require('express');
const { auth, authorizeRoles } = require('../middleware/auth');
const statsController = require('../controllers/statsController');

const router = express.Router();

router.get('/posts', auth, authorizeRoles('admin'), statsController.getPostStats);

module.exports = router;
