const { body } = require('express-validator');

module.exports = {
  create: [
    body('impresora_id').isInt({ min: 1 }).withMessage('La impresora es obligatoria.'),
    body('contador').isInt({ min: 0 }).withMessage('El contador debe ser numérico.'),
    body('cantidad_papel').isInt({ min: 0 }).withMessage('La cantidad de papel debe ser numérica.'),
    body('fecha').isISO8601().withMessage('La fecha debe ser válida.'),
    body('cambio_toner').optional().isBoolean().withMessage('El cambio de tóner debe ser booleano.')
  ]
};
