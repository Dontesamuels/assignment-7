// app.js
const express = require("express");
const bodyParser = require("body-parser");
const userRoutes = require("./routes/userRoutes");
const gameRoutes = require("./routes/gameRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/users", userRoutes);
app.use("/games", gameRoutes);
app.use("/reviews", reviewRoutes);

// Base route
app.get("/", (req, res) => {
  res.send("Game Collection Tracker API is running...");
});

module.exports = app;
