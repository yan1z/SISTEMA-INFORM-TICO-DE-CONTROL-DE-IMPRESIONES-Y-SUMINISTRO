const dailyRecordService = require('../services/dailyRecord.service');
const { success } = require('../utils/apiResponse');

const create = async (req, res) =>
  success(
    res,
    'Registro diario creado.',
    await dailyRecordService.create(req.body, req.user.id),
    201
  );

const list = async (req, res) =>
  success(res, 'Registros diarios obtenidos.', await dailyRecordService.list());

module.exports = { create, list };
