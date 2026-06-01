const { body, param, query } = require('express-validator');

const common = [
  body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio.'),
  body('tipo').trim().notEmpty().withMessage('El tipo es obligatorio.'),
  body('cantidad').isInt({ min: 0 }).withMessage('La cantidad no puede ser negativa.'),
  body('stock_minimo').isInt({ min: 0 }).withMessage('El stock mínimo no puede ser negativo.'),
  body('stock_maximo').isInt({ min: 0 }).withMessage('El stock máximo no puede ser negativo.'),
  body('codigo_unico').trim().notEmpty().withMessage('El código único es obligatorio.'),
  body('fecha_ingreso').isISO8601().withMessage('La fecha de ingreso debe ser válida.')
];

module.exports = {
  id: [param('id').isInt({ min: 1 }).withMessage('ID inválido.')],
  list: [query('q').optional().trim().isLength({ max: 120 }).withMessage('Búsqueda demasiado larga.')],
  create: common,
  update: common,
  movement: [
    param('id').isInt({ min: 1 }).withMessage('ID inválido.'),
    body('tipo').isIn(['entrada', 'salida']).withMessage('Tipo de movimiento inválido.'),
    body('cantidad').isInt({ min: 1 }).withMessage('La cantidad debe ser mayor que cero.'),
    body('observacion').optional().trim().isLength({ max: 255 }).withMessage('Observación demasiado larga.')
  ]
};
