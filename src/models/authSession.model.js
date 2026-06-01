module.exports = (sequelize, DataTypes) => {
  const AuthSession = sequelize.define(
    'AuthSession',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      token_id: { type: DataTypes.UUID, allowNull: false, unique: true },
      expires_at: { type: DataTypes.DATE, allowNull: false },
      revoked_at: { type: DataTypes.DATE, allowNull: true }
    },
    {
      tableName: 'auth_sessions'
    }
  );

  AuthSession.associate = (models) => {
    AuthSession.belongsTo(models.User, { foreignKey: 'user_id', as: 'usuario' });
  };

  return AuthSession;
};
