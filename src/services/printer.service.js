const AppError = require('../utils/AppError');
const { Printer } = require('../models');

const list = () => Printer.findAll({ order: [['id', 'ASC']] });

const getById = async (id) => {
  const printer = await Printer.findByPk(id);
  if (!printer) throw new AppError('Impresora no encontrada.', 404);
  return printer;
};

const create = (payload) => Printer.create(payload);

const update = async (id, payload) => {
  const printer = await getById(id);
  await printer.update(payload);
  return printer;
};

const remove = async (id) => {
  const printer = await getById(id);
  await printer.destroy();
};

module.exports = { list, getById, create, update, remove };
