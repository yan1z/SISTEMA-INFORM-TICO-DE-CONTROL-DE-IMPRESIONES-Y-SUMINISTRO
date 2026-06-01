const AppError = require('../utils/AppError');
const { sequelize, DailyRecord, Printer, User } = require('../models');

const create = async (payload, usuarioId) =>
  sequelize.transaction(async (transaction) => {
    const printer = await Printer.findByPk(payload.impresora_id, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (!printer) {
      throw new AppError('La impresora indicada no existe.', 404);
    }

    if (payload.contador < printer.contador_actual) {
      throw new AppError('El contador no puede ser menor al contador actual de la impresora.', 400);
    }

    const record = await DailyRecord.create(
      {
        ...payload,
        usuario_id: usuarioId
      },
      { transaction }
    );

    await printer.update({ contador_actual: payload.contador }, { transaction });
    return record;
  });

const list = () =>
  DailyRecord.findAll({
    include: [
      { model: Printer, as: 'impresora', attributes: ['id', 'nombre', 'ubicacion'] },
      { model: User, as: 'usuario', attributes: ['id', 'nombre', 'usuario'] }
    ],
    order: [['fecha', 'DESC']]
  });

module.exports = { create, list };
