const { query } = require('express-validator');

module.exports = {
  monthly: [
    query('year').optional().isInt({ min: 2000, max: 2100 }).withMessage('Año inválido.'),
    query('month').optional().isInt({ min: 1, max: 12 }).withMessage('Mes inválido.')
  ]
};
