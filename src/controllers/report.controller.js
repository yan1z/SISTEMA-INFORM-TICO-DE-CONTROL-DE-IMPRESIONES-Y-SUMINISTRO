const reportService = require('../services/report.service');
const { success } = require('../utils/apiResponse');

const monthly = async (req, res) => {
  const today = new Date();
  const year = Number(req.query.year || today.getFullYear());
  const month = Number(req.query.month || today.getMonth() + 1);
  return success(res, 'Reporte mensual generado.', await reportService.monthlyConsumption({ year, month }));
};

const tonerPerformance = async (req, res) =>
  success(res, 'Reporte de rendimiento de tóner generado.', await reportService.tonerPerformance());

const projections = async (req, res) =>
  success(res, 'Proyección de pedidos generada.', await reportService.projections());

module.exports = { monthly, tonerPerformance, projections };
