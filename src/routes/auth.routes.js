const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

/* POST /api/auth/register */
router.post('/register', authController.userRegister);

/* POST /api/auth/login */
router.post('/login', authController.userLogin);

module.exports = router;