const authService = require('../services/auth.service');
const { success } = require('../utils/apiResponse');

const login = async (req, res) => {
  const data = await authService.login(req.body);
  return success(res, 'Inicio de sesión exitoso.', data);
};

const logout = async (req, res) => {
  await authService.logout(req.tokenPayload.jti);
  return success(res, 'Sesión cerrada correctamente.', {
    instruction: 'El frontend debe eliminar el token almacenado.'
  });
};

const profile = async (req, res) =>
  success(res, 'Perfil obtenido correctamente.', authService.profile(req.user));

module.exports = { login, logout, profile };
