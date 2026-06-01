const maintenanceService = require('../services/maintenance.service');
const { success } = require('../utils/apiResponse');

const list = async (req, res) =>
  success(res, 'Mantenimientos obtenidos.', await maintenanceService.list());
const create = async (req, res) =>
  success(res, 'Mantenimiento creado.', await maintenanceService.create(req.body), 201);
const update = async (req, res) =>
  success(res, 'Mantenimiento actualizado.', await maintenanceService.update(req.params.id, req.body));

module.exports = { list, create, update };
