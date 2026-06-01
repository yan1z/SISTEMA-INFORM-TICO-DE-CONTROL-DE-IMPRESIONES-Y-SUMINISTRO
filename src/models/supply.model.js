module.exports = (sequelize, DataTypes) => {
  const Supply = sequelize.define(
    'Supply',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      nombre: { type: DataTypes.STRING, allowNull: false },
      tipo: { type: DataTypes.STRING, allowNull: false },
      cantidad: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
      stock_minimo: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
      stock_maximo: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
      codigo_unico: { type: DataTypes.STRING, allowNull: false, unique: true },
      fecha_ingreso: { type: DataTypes.DATEONLY, allowNull: false }
    },
    {
      tableName: 'supplies'
    }
  );

  Supply.associate = (models) => {
    Supply.hasMany(models.SupplyMovement, { foreignKey: 'suministro_id', as: 'movimientos' });
  };

  return Supply;
};
