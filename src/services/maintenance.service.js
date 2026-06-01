const AppError = require('../utils/AppError');
const { Maintenance, Printer } = require('../models');

const list = () =>
  Maintenance.findAll({
    include: [{ model: Printer, as: 'impresora', attributes: ['id', 'nombre', 'ubicacion'] }],
    order: [['fecha', 'DESC']]
  });

const create = async (payload) => {
  const printer = await Printer.findByPk(payload.impresora_id);
  if (!printer) throw new AppError('La impresora indicada no existe.', 404);
  return Maintenance.create(payload);
};

const update = async (id, payload) => {
  const maintenance = await Maintenance.findByPk(id);
  if (!maintenance) throw new AppError('Mantenimiento no encontrado.', 404);
  await maintenance.update(payload);
  return maintenance;
};

module.exports = { list, create, update };
