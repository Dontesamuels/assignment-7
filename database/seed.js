const sequelize = require("./database");
const TrackModel = require("../models/track");

// Initialize the model using your sequelize connection
const Track = TrackModel(sequelize);

async function seedDatabase() {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();
    console.log("Connected.");

    // Sync the table so Sequelize creates it if missing
    await sequelize.sync({ force: true });

    const sampleTracks = [
      {
        songTitle: "Billie Jean",
        artistName: "Michael Jackson",
        albumName: "Thriller",
        genre: "Pop",
        duration: 294,
        releaseYear: 1982,
      },
      {
        songTitle: "Smells Like Teen Spirit",
        artistName: "Nirvana",
        albumName: "Nevermind",
        genre: "Rock",
        duration: 301,
        releaseYear: 1991,
      },
      {
        songTitle: "Lose Yourself",
        artistName: "Eminem",
        albumName: "8 Mile",
        genre: "Hip-Hop",
        duration: 326,
        releaseYear: 2002,
      },
    ];

    console.log("Seeding tracks...");
    await Track.bulkCreate(sampleTracks);
    console.log("Seeding complete.");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await sequelize.close();
    console.log("Database connection closed.");
  }
}

seedDatabase();
