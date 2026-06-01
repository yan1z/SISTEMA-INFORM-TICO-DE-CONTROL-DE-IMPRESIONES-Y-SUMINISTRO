module.exports = (sequelize, DataTypes) => {
  const DailyRecord = sequelize.define(
    'DailyRecord',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      impresora_id: { type: DataTypes.INTEGER, allowNull: false },
      contador: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
      cantidad_papel: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
      cambio_toner: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      fecha: { type: DataTypes.DATEONLY, allowNull: false },
      usuario_id: { type: DataTypes.INTEGER, allowNull: false }
    },
    {
      tableName: 'daily_records',
      indexes: [{ unique: true, fields: ['impresora_id', 'fecha'] }]
    }
  );

  DailyRecord.associate = (models) => {
    DailyRecord.belongsTo(models.Printer, { foreignKey: 'impresora_id', as: 'impresora' });
    DailyRecord.belongsTo(models.User, { foreignKey: 'usuario_id', as: 'usuario' });
  };

  return DailyRecord;
};
