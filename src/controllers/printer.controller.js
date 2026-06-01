const printerService = require('../services/printer.service');
const { success } = require('../utils/apiResponse');

const list = async (req, res) => success(res, 'Impresoras obtenidas.', await printerService.list());
const getById = async (req, res) =>
  success(res, 'Impresora obtenida.', await printerService.getById(req.params.id));
const create = async (req, res) =>
  success(res, 'Impresora creada.', await printerService.create(req.body), 201);
const update = async (req, res) =>
  success(res, 'Impresora actualizada.', await printerService.update(req.params.id, req.body));
const remove = async (req, res) => {
  await printerService.remove(req.params.id);
  return success(res, 'Impresora eliminada.');
};

module.exports = { list, getById, create, update, remove };
