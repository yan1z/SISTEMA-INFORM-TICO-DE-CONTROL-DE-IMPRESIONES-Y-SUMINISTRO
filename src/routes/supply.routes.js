const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const controller = require('../controllers/supply.controller');
const validator = require('../validators/supply.validator');
const validateRequest = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/roles.middleware');

const router = Router();
router.use(authenticate);

router.get('/', validator.list, validateRequest, asyncHandler(controller.list));
router.get('/:id', validator.id, validateRequest, asyncHandler(controller.getById));
router.post('/', authorize('administrador', 'supervisor'), validator.create, validateRequest, asyncHandler(controller.create));
router.put('/:id', authorize('administrador', 'supervisor'), validator.id, validator.update, validateRequest, asyncHandler(controller.update));
router.delete('/:id', authorize('administrador'), validator.id, validateRequest, asyncHandler(controller.remove));
router.post('/:id/movements', authorize('administrador', 'supervisor', 'operario'), validator.movement, validateRequest, asyncHandler(controller.movement));

module.exports = router;
