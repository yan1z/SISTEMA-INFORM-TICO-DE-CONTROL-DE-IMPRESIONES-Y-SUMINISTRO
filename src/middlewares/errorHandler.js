const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  next(new AppError(`Ruta no encontrada: ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un registro con un valor único duplicado.',
      data: { fields: err.fields }
    });
  }

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Error de validación.',
      data: { errors: err.errors.map((item) => item.message) }
    });
  }

  const statusCode = err.statusCode || 500;
  const payload = {
    success: false,
    message: err.message || 'Error interno del servidor.',
    data: err.details || {}
  };

  if (process.env.NODE_ENV === 'development' && statusCode === 500) {
    payload.data.stack = err.stack;
  }

  return res.status(statusCode).json(payload);
};

module.exports = { notFound, errorHandler };
