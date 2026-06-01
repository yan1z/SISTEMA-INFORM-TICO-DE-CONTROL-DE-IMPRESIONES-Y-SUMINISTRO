const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const env = require('../config/env');
const AppError = require('../utils/AppError');
const { User, Role, AuthSession } = require('../models');

const roleRedirects = {
  administrador: '/admin',
  supervisor: '/supervision',
  operario: '/operaciones',
  tecnico: '/mantenimiento'
};

const login = async ({ usuario, password }) => {
  const user = await User.findOne({
    where: { usuario, activo: true },
    include: [{ model: Role, as: 'rol', attributes: ['id', 'nombre'] }]
  });

  if (!user) {
    throw new AppError('Usuario o contraseña incorrectos.', 401);
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    throw new AppError('Usuario o contraseña incorrectos.', 401);
  }

  const tokenId = randomUUID();
  const token = jwt.sign(
    {
      id: user.id,
      usuario: user.usuario,
      role: user.rol.nombre,
      jti: tokenId
    },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
  const decoded = jwt.decode(token);
  await AuthSession.create({
    user_id: user.id,
    token_id: tokenId,
    expires_at: new Date(decoded.exp * 1000)
  });

  return {
    token,
    user: {
      id: user.id,
      nombre: user.nombre,
      usuario: user.usuario,
      rol: user.rol.nombre
    },
    redirectTo: roleRedirects[user.rol.nombre] || '/'
  };
};

const profile = (user) => ({
  id: user.id,
  nombre: user.nombre,
  usuario: user.usuario,
  rol: user.rol.nombre,
  redirectTo: roleRedirects[user.rol.nombre] || '/'
});

const logout = async (tokenId) => {
  await AuthSession.update(
    { revoked_at: new Date() },
    {
      where: {
        token_id: tokenId,
        revoked_at: null
      }
    }
  );
};

module.exports = { login, profile, logout };
