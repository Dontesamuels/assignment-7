// models/index.js
const { Sequelize } = require("sequelize");
const path = require("path");

// Initialize Sequelize using SQLite database
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../database/music_library.db"),
});

// Import models
const TrackModel = require("./track");

// Initialize models
const Track = TrackModel(sequelize);

// Export database connection and models
module.exports = {
  sequelize,
  Track,
};
