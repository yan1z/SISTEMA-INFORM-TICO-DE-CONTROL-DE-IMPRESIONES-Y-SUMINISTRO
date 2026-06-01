module.exports = (sequelize, DataTypes) => {
  const Maintenance = sequelize.define(
    'Maintenance',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      impresora_id: { type: DataTypes.INTEGER, allowNull: false },
      descripcion: { type: DataTypes.TEXT, allowNull: false },
      tecnico_asignado: { type: DataTypes.STRING, allowNull: false },
      estado: {
        type: DataTypes.ENUM('pendiente', 'en_proceso', 'finalizado'),
        allowNull: false,
        defaultValue: 'pendiente'
      },
      fecha: { type: DataTypes.DATEONLY, allowNull: false },
      solucion: { type: DataTypes.TEXT, allowNull: true }
    },
    {
      tableName: 'maintenance'
    }
  );

  Maintenance.associate = (models) => {
    Maintenance.belongsTo(models.Printer, { foreignKey: 'impresora_id', as: 'impresora' });
  };

  return Maintenance;
};
