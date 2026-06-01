module.exports = (sequelize, DataTypes) => {
  const Printer = sequelize.define(
    'Printer',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nombre: { type: DataTypes.STRING, allowNull: false },
      modelo: { type: DataTypes.STRING, allowNull: true },
      ubicacion: { type: DataTypes.STRING, allowNull: false },
      estado: {
        type: DataTypes.ENUM('activa', 'inactiva', 'mantenimiento'),
        allowNull: false,
        defaultValue: 'activa'
      },
      contador_actual: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: { min: 0 }
      }
    },
    {
      tableName: 'printers'
    }
  );

  Printer.associate = (models) => {
    Printer.hasMany(models.Maintenance, { foreignKey: 'impresora_id', as: 'mantenimientos' });
    Printer.hasMany(models.DailyRecord, { foreignKey: 'impresora_id', as: 'registros_diarios' });
  };

  return Printer;
};
