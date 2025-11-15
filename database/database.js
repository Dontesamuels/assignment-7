const { Sequelize } = require("sequelize");

// Create SQLite connection
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: __dirname + "/database.sqlite", // saves database file in /database
  logging: false,
});

module.exports = sequelize;
