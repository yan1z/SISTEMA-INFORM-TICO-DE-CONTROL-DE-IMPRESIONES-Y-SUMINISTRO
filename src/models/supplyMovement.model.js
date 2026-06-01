module.exports = (sequelize, DataTypes) => {
  const SupplyMovement = sequelize.define(
    'SupplyMovement',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      suministro_id: { type: DataTypes.INTEGER, allowNull: false },
      tipo: {
        type: DataTypes.ENUM('entrada', 'salida'),
        allowNull: false
      },
      cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 }
      },
      observacion: { type: DataTypes.STRING, allowNull: true },
      fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
    },
    {
      tableName: 'supply_movements'
    }
  );

  SupplyMovement.associate = (models) => {
    SupplyMovement.belongsTo(models.Supply, { foreignKey: 'suministro_id', as: 'suministro' });
  };

  return SupplyMovement;
};
