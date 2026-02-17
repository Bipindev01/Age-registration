const express = require('express');
const router = express.Router();

const { registerUser } = require('../controllers/registerController');
const checkAge = require('../middlewares/checkAge');

router.post('/register', checkAge, registerUser);

module.exports = router;

