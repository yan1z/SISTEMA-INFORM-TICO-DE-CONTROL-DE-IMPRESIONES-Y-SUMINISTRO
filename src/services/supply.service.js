const { Op } = require('sequelize');
const AppError = require('../utils/AppError');
const { sequelize, Supply, SupplyMovement } = require('../models');

const list = async ({ q }) => {
  const where = q
    ? {
        [Op.or]: [
          { nombre: { [Op.iLike]: `%${q}%` } },
          { codigo_unico: { [Op.iLike]: `%${q}%` } }
        ]
      }
    : {};

  const supplies = await Supply.findAll({ where, order: [['nombre', 'ASC']] });
  return supplies.map((supply) => ({
    ...supply.toJSON(),
    stock_bajo: supply.cantidad <= supply.stock_minimo
  }));
};

const getById = async (id) => {
  const supply = await Supply.findByPk(id, {
    include: [{ model: SupplyMovement, as: 'movimientos' }]
  });
  if (!supply) throw new AppError('Suministro no encontrado.', 404);
  return supply;
};

const create = async (payload) => {
  if (payload.stock_maximo < payload.stock_minimo) {
    throw new AppError('El stock máximo no puede ser menor que el stock mínimo.', 400);
  }

  const duplicate = await Supply.findOne({ where: { codigo_unico: payload.codigo_unico } });
  if (duplicate) {
    throw new AppError('Ya existe un suministro con ese código único.', 409);
  }

  return Supply.create(payload);
};

const update = async (id, payload) => {
  const supply = await getById(id);
  const stockMinimo = payload.stock_minimo ?? supply.stock_minimo;
  const stockMaximo = payload.stock_maximo ?? supply.stock_maximo;

  if (stockMaximo < stockMinimo) {
    throw new AppError('El stock máximo no puede ser menor que el stock mínimo.', 400);
  }

  if (payload.codigo_unico && payload.codigo_unico !== supply.codigo_unico) {
    const duplicate = await Supply.findOne({ where: { codigo_unico: payload.codigo_unico } });
    if (duplicate) {
      throw new AppError('Ya existe un suministro con ese código único.', 409);
    }
  }

  await supply.update(payload);
  return supply;
};

const remove = async (id) => {
  const supply = await getById(id);
  await supply.destroy();
};

const registerMovement = async (id, { tipo, cantidad, observacion }) =>
  sequelize.transaction(async (transaction) => {
    const supply = await Supply.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
    if (!supply) throw new AppError('Suministro no encontrado.', 404);

    const delta = tipo === 'entrada' ? cantidad : -cantidad;
    const nextQuantity = supply.cantidad + delta;
    if (nextQuantity < 0) {
      throw new AppError('La salida dejaría el stock en negativo.', 400);
    }

    await supply.update({ cantidad: nextQuantity }, { transaction });
    const movement = await SupplyMovement.create(
      { suministro_id: id, tipo, cantidad, observacion },
      { transaction }
    );

    return { supply, movement, stock_bajo: supply.cantidad <= supply.stock_minimo };
  });

module.exports = { list, getById, create, update, remove, registerMovement };
