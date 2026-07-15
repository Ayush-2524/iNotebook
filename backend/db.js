const mongoose = require('mongoose');

// MongoDB connection string for the local database
const mongoURI = "mongodb://localhost:27017/inotebook";

// Connect to MongoDB when the server starts
async function connectToMongo() {
  await mongoose.connect(mongoURI)
    .then(() => console.log("Connected to Mongo Successfully"))
    .catch(err => console.log(err));
}

module.exports = connectToMongo;