const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const controller = require('../controllers/dailyRecord.controller');
const validator = require('../validators/dailyRecord.validator');
const validateRequest = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/roles.middleware');

const router = Router();
router.use(authenticate);

router.post('/', authorize('administrador', 'supervisor', 'operario'), validator.create, validateRequest, asyncHandler(controller.create));
router.get('/', asyncHandler(controller.list));

module.exports = router;
