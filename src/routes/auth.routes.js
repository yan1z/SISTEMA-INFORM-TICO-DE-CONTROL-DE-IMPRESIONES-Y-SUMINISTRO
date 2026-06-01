const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const authController = require('../controllers/auth.controller');
const authValidator = require('../validators/auth.validator');
const validateRequest = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/auth.middleware');

const router = Router();

router.post('/login', authValidator.login, validateRequest, asyncHandler(authController.login));
router.post('/logout', authenticate, asyncHandler(authController.logout));
router.get('/profile', authenticate, asyncHandler(authController.profile));

module.exports = router;
