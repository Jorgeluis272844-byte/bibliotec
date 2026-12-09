const express = require('express');
const controller = require('../controllers/authController');
const validate = require('../middlewares/validate');
const { registerSchema } = require('../schemas/authSchema');

const router = express.Router();

router.post('/register', validate(registerSchema), controller.register);

module.exports = router;
