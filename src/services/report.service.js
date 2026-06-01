const { Op, fn, col, literal } = require('sequelize');
const { DailyRecord, Supply, SupplyMovement } = require('../models');

const monthlyConsumption = async ({ year, month }) => {
  const start = `${year}-${String(month).padStart(2, '0')}-01`;
  const nextMonth = month === 12 ? `${year + 1}-01-01` : `${year}-${String(month + 1).padStart(2, '0')}-01`;

  return DailyRecord.findAll({
    attributes: [
      'impresora_id',
      [fn('SUM', col('cantidad_papel')), 'papel_total'],
      [fn('MAX', col('contador')), 'contador_maximo'],
      [fn('MIN', col('contador')), 'contador_minimo']
    ],
    where: {
      fecha: {
        [Op.gte]: start,
        [Op.lt]: nextMonth
      }
    },
    group: ['impresora_id'],
    order: [['impresora_id', 'ASC']]
  });
};

const tonerPerformance = async () =>
  DailyRecord.findAll({
    attributes: [
      'impresora_id',
      [fn('COUNT', literal('CASE WHEN cambio_toner = true THEN 1 END')), 'cambios_toner'],
      [fn('MAX', col('contador')), 'contador_maximo'],
      [fn('MIN', col('contador')), 'contador_minimo']
    ],
    group: ['impresora_id'],
    order: [['impresora_id', 'ASC']]
  });

const projections = async () => {
  const supplies = await Supply.findAll({ order: [['nombre', 'ASC']] });
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentOutflows = await SupplyMovement.findAll({
    attributes: ['suministro_id', [fn('SUM', col('cantidad')), 'salidas_30_dias']],
    where: {
      tipo: 'salida',
      fecha: {
        [Op.gte]: thirtyDaysAgo
      }
    },
    group: ['suministro_id']
  });

  const outflowMap = new Map(
    recentOutflows.map((item) => [item.suministro_id, Number(item.get('salidas_30_dias'))])
  );

  return supplies.map((supply) => {
    const consumo30Dias = outflowMap.get(supply.id) || 0;
    const promedioDiario = consumo30Dias / 30;
    const diasRestantes = promedioDiario > 0 ? Number((supply.cantidad / promedioDiario).toFixed(1)) : null;
    const cantidadSugerida = Math.max(supply.stock_maximo - supply.cantidad, 0);

    return {
      suministro_id: supply.id,
      nombre: supply.nombre,
      cantidad_actual: supply.cantidad,
      consumo_30_dias: consumo30Dias,
      dias_restantes_estimados: diasRestantes,
      cantidad_sugerida_pedido: cantidadSugerida,
      requiere_pedido: supply.cantidad <= supply.stock_minimo
    };
  });
};

module.exports = { monthlyConsumption, tonerPerformance, projections };
