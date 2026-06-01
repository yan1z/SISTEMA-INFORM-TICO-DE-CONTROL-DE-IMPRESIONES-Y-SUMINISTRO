const { body } = require('express-validator');

module.exports = {
  login: [
    body('usuario').trim().notEmpty().withMessage('El usuario es obligatorio.'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria.')
  ]
};
