const { body, param } = require('express-validator');

module.exports = {
  create: [
    body('impresora_id').isInt({ min: 1 }).withMessage('La impresora es obligatoria.'),
    body('descripcion').trim().notEmpty().withMessage('La descripción es obligatoria.'),
    body('tecnico_asignado').trim().notEmpty().withMessage('El técnico asignado es obligatorio.'),
    body('estado')
      .optional()
      .isIn(['pendiente', 'en_proceso', 'finalizado'])
      .withMessage('Estado inválido.'),
    body('fecha').isISO8601().withMessage('La fecha debe ser válida.'),
    body('solucion').optional().trim()
  ],
  update: [
    param('id').isInt({ min: 1 }).withMessage('ID inválido.'),
    body('estado')
      .optional()
      .isIn(['pendiente', 'en_proceso', 'finalizado'])
      .withMessage('Estado inválido.'),
    body('descripcion').optional().trim().notEmpty().withMessage('La descripción no puede quedar vacía.'),
    body('tecnico_asignado').optional().trim().notEmpty().withMessage('El técnico no puede quedar vacío.'),
    body('fecha').optional().isISO8601().withMessage('La fecha debe ser válida.'),
    body('solucion').optional().trim()
  ]
};
