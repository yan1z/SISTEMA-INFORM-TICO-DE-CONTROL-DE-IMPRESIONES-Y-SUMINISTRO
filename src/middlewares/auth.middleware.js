const jwt = require('jsonwebtoken');
const env = require('../config/env');
const AppError = require('../utils/AppError');
const { User, Role, AuthSession } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      throw new AppError('Token de autenticación requerido.', 401);
    }

    const payload = jwt.verify(token, env.jwt.secret);
    const session = await AuthSession.findOne({
      where: {
        token_id: payload.jti,
        user_id: payload.id,
        revoked_at: null
      }
    });

    if (!session || session.expires_at <= new Date()) {
      throw new AppError('La sesión ya no está activa.', 401);
    }

    const user = await User.findOne({
      where: { id: payload.id, activo: true },
      include: [{ model: Role, as: 'rol', attributes: ['id', 'nombre'] }]
    });

    if (!user) {
      throw new AppError('Usuario no autorizado.', 401);
    }

    req.user = user;
    req.token = token;
    req.session = session;
    req.tokenPayload = payload;
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Token inválido o expirado.', 401));
    }

    return next(error);
  }
};

module.exports = { authenticate };
