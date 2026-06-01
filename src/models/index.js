const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const models = {
  Role: require('./role.model')(sequelize, DataTypes),
  User: require('./user.model')(sequelize, DataTypes),
  AuthSession: require('./authSession.model')(sequelize, DataTypes),
  Printer: require('./printer.model')(sequelize, DataTypes),
  Supply: require('./supply.model')(sequelize, DataTypes),
  SupplyMovement: require('./supplyMovement.model')(sequelize, DataTypes),
  Maintenance: require('./maintenance.model')(sequelize, DataTypes),
  DailyRecord: require('./dailyRecord.model')(sequelize, DataTypes)
};

Object.values(models).forEach((model) => {
  if (model.associate) {
    model.associate(models);
  }
});

module.exports = {
  sequelize,
  ...models
};
