'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('roles', [
      { id: 1, nombre: 'administrador', createdAt: now, updatedAt: now },
      { id: 2, nombre: 'supervisor', createdAt: now, updatedAt: now },
      { id: 3, nombre: 'operario', createdAt: now, updatedAt: now },
      { id: 4, nombre: 'tecnico', createdAt: now, updatedAt: now }
    ]);

    const users = [
      { nombre: 'Administrador General', usuario: 'admin', password: 'Admin123*', role_id: 1 },
      { nombre: 'Usuario Supervisor', usuario: 'supervisor', password: 'Supervisor123*', role_id: 2 },
      { nombre: 'Usuario Operario', usuario: 'operario', password: 'Operario123*', role_id: 3 },
      { nombre: 'Usuario Tecnico', usuario: 'tecnico', password: 'Tecnico123*', role_id: 4 }
    ];

    await queryInterface.bulkInsert(
      'users',
      await Promise.all(
        users.map(async (user) => ({
          nombre: user.nombre,
          usuario: user.usuario,
          password_hash: await bcrypt.hash(user.password, 10),
          activo: true,
          role_id: user.role_id,
          createdAt: now,
          updatedAt: now
        }))
      )
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      usuario: ['admin', 'supervisor', 'operario', 'tecnico']
    });
    await queryInterface.bulkDelete('roles', null, {});
  }
};
