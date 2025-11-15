// database/setup.js
const { sequelize, Track } = require("../models");

// Async function to authenticate, sync DB, then close
async function setupDatabase() {
  try {
    console.log("Connecting to the database...");
    await sequelize.authenticate();
    console.log("Connection successful.");

    console.log("Syncing models...");
    await sequelize.sync({ force: true }); // recreates tables
    console.log("Database synced.");

  } catch (error) {
    console.error("Error setting up the database:", error);
  } finally {
    await sequelize.close();
    console.log("Database connection closed.");
  }
}

setupDatabase();
