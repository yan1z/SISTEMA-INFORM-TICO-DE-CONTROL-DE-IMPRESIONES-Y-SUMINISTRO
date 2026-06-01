const { body, param } = require('express-validator');

const payload = [
  body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio.'),
  body('ubicacion').trim().notEmpty().withMessage('La ubicación es obligatoria.'),
  body('contador_actual')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El contador debe ser numérico y no negativo.'),
  body('estado')
    .optional()
    .isIn(['activa', 'inactiva', 'mantenimiento'])
    .withMessage('Estado de impresora inválido.')
];

module.exports = {
  id: [param('id').isInt({ min: 1 }).withMessage('ID inválido.')],
  create: payload,
  update: payload
};
