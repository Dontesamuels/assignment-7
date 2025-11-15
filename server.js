const express = require("express");
const { sequelize, Track } = require("./database/setup");
require("dotenv").config();

const app = express();
app.use(express.json());

// GET all tracks
app.get("/api/tracks", async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tracks" });
  }
});

// GET track by ID
app.get("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: "Track not found" });
    res.json(track);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch track" });
  }
});

// POST create a new track
app.post("/api/tracks", async (req, res) => {
  try {
    const { songTitle, artistName, albumName, genre } = req.body;

    if (!songTitle || !artistName || !albumName || !genre) {
      return res
        .status(400)
        .json({ error: "songTitle, artistName, albumName, and genre are required" });
    }

    const newTrack = await Track.create(req.body);
    res.status(201).json(newTrack);
  } catch (err) {
    res.status(500).json({ error: "Failed to create track" });
  }
});

// PUT update track
app.put("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: "Track not found" });

    await track.update(req.body);
    res.json(track);
  } catch (err) {
    res.status(500).json({ error: "Failed to update track" });
  }
});

// DELETE track
app.delete("/api/tracks/:id", async (req, res) => {
  try {
    const deleted = await Track.destroy({ where: { trackId: req.params.id } });

    if (!deleted) return res.status(404).json({ error: "Track not found" });

    res.json({ message: "Track deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete track" });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
