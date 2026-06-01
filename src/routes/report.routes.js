const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const controller = require('../controllers/report.controller');
const validator = require('../validators/report.validator');
const validateRequest = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/roles.middleware');

const router = Router();
router.use(authenticate, authorize('administrador', 'supervisor'));

router.get('/monthly', validator.monthly, validateRequest, asyncHandler(controller.monthly));
router.get('/toner-performance', asyncHandler(controller.tonerPerformance));
router.get('/projections', asyncHandler(controller.projections));

module.exports = router;
