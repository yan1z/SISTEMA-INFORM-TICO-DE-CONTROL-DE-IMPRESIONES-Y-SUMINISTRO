require('dotenv').config();

const shared = {
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'control_impresiones',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  dialect: 'postgres'
};

module.exports = {
  development: shared,
  test: {
    ...shared,
    database: process.env.DB_TEST_NAME || `${shared.database}_test`
  },
  production: {
    ...shared,
    logging: false
  }
};
