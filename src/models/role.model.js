module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define(
    'Role',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      }
    },
    {
      tableName: 'roles'
    }
  );

  Role.associate = (models) => {
    Role.hasMany(models.User, { foreignKey: 'role_id', as: 'usuarios' });
  };

  return Role;
};
