const express = require('express');
const { validate, registerSchema, loginSchema } = require('../middleware/validation');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', authController.refreshToken);

module.exports = router;
