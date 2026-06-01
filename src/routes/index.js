const { Router } = require('express');

const router = Router();

router.use('/auth', require('./auth.routes'));
router.use('/printers', require('./printer.routes'));
router.use('/supplies', require('./supply.routes'));
router.use('/maintenance', require('./maintenance.routes'));
router.use('/daily-records', require('./dailyRecord.routes'));
router.use('/reports', require('./report.routes'));

module.exports = router;
