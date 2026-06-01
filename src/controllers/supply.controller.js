const supplyService = require('../services/supply.service');
const { success } = require('../utils/apiResponse');

const list = async (req, res) => success(res, 'Suministros obtenidos.', await supplyService.list(req.query));
const getById = async (req, res) =>
  success(res, 'Suministro obtenido.', await supplyService.getById(req.params.id));
const create = async (req, res) =>
  success(res, 'Suministro creado.', await supplyService.create(req.body), 201);
const update = async (req, res) =>
  success(res, 'Suministro actualizado.', await supplyService.update(req.params.id, req.body));
const remove = async (req, res) => {
  await supplyService.remove(req.params.id);
  return success(res, 'Suministro eliminado.');
};
const movement = async (req, res) =>
  success(
    res,
    'Movimiento registrado.',
    await supplyService.registerMovement(req.params.id, req.body),
    201
  );

module.exports = { list, getById, create, update, remove, movement };
