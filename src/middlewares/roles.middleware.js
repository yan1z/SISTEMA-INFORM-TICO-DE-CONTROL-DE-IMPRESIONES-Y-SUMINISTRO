const AppError = require('../utils/AppError');

const authorize = (...roles) => (req, res, next) => {
  const role = req.user?.rol?.nombre;

  if (!role || !roles.includes(role)) {
    return next(new AppError('No tiene permisos para realizar esta acción.', 403));
  }

  return next();
};

module.exports = { authorize };
