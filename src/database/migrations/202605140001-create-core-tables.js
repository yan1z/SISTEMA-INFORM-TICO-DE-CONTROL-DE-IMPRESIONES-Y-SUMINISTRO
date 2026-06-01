'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('roles', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nombre: { allowNull: false, unique: true, type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('users', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nombre: { allowNull: false, type: Sequelize.STRING },
      usuario: { allowNull: false, unique: true, type: Sequelize.STRING },
      password_hash: { allowNull: false, type: Sequelize.STRING },
      activo: { allowNull: false, defaultValue: true, type: Sequelize.BOOLEAN },
      role_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'roles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('auth_sessions', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      token_id: { allowNull: false, unique: true, type: Sequelize.UUID },
      expires_at: { allowNull: false, type: Sequelize.DATE },
      revoked_at: { allowNull: true, type: Sequelize.DATE },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('printers', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nombre: { allowNull: false, type: Sequelize.STRING },
      modelo: { allowNull: true, type: Sequelize.STRING },
      ubicacion: { allowNull: false, type: Sequelize.STRING },
      estado: {
        allowNull: false,
        defaultValue: 'activa',
        type: Sequelize.ENUM('activa', 'inactiva', 'mantenimiento')
      },
      contador_actual: { allowNull: false, defaultValue: 0, type: Sequelize.INTEGER },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('supplies', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nombre: { allowNull: false, type: Sequelize.STRING },
      tipo: { allowNull: false, type: Sequelize.STRING },
      cantidad: { allowNull: false, defaultValue: 0, type: Sequelize.INTEGER },
      stock_minimo: { allowNull: false, defaultValue: 0, type: Sequelize.INTEGER },
      stock_maximo: { allowNull: false, defaultValue: 0, type: Sequelize.INTEGER },
      codigo_unico: { allowNull: false, unique: true, type: Sequelize.STRING },
      fecha_ingreso: { allowNull: false, type: Sequelize.DATEONLY },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('supply_movements', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      suministro_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'supplies', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      tipo: { allowNull: false, type: Sequelize.ENUM('entrada', 'salida') },
      cantidad: { allowNull: false, type: Sequelize.INTEGER },
      observacion: { allowNull: true, type: Sequelize.STRING },
      fecha: { allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'), type: Sequelize.DATE },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('maintenance', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      impresora_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'printers', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      descripcion: { allowNull: false, type: Sequelize.TEXT },
      tecnico_asignado: { allowNull: false, type: Sequelize.STRING },
      estado: {
        allowNull: false,
        defaultValue: 'pendiente',
        type: Sequelize.ENUM('pendiente', 'en_proceso', 'finalizado')
      },
      fecha: { allowNull: false, type: Sequelize.DATEONLY },
      solucion: { allowNull: true, type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.createTable('daily_records', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      impresora_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'printers', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      contador: { allowNull: false, type: Sequelize.INTEGER },
      cantidad_papel: { allowNull: false, defaultValue: 0, type: Sequelize.INTEGER },
      cambio_toner: { allowNull: false, defaultValue: false, type: Sequelize.BOOLEAN },
      fecha: { allowNull: false, type: Sequelize.DATEONLY },
      usuario_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    await queryInterface.addConstraint('daily_records', {
      fields: ['impresora_id', 'fecha'],
      type: 'unique',
      name: 'daily_records_printer_date_unique'
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('daily_records');
    await queryInterface.dropTable('maintenance');
    await queryInterface.dropTable('supply_movements');
    await queryInterface.dropTable('supplies');
    await queryInterface.dropTable('printers');
    await queryInterface.dropTable('auth_sessions');
    await queryInterface.dropTable('users');
    await queryInterface.dropTable('roles');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_printers_estado";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_supply_movements_tipo";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_maintenance_estado";');
  }
};
