const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const controller = require('../controllers/maintenance.controller');
const validator = require('../validators/maintenance.validator');
const validateRequest = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/roles.middleware');

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(controller.list));
router.post('/', authorize('administrador', 'supervisor', 'tecnico'), validator.create, validateRequest, asyncHandler(controller.create));
router.put('/:id', authorize('administrador', 'supervisor', 'tecnico'), validator.update, validateRequest, asyncHandler(controller.update));

module.exports = router;
