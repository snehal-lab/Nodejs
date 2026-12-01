// Import the Mongoose library
const mongoose = require("mongoose");

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect to the MongoDB database
    await mongoose.connect(process.env.MONGO_URI);

    // Display success message
    console.log("MongoDB Connected");
  } catch (err) {
    // Display error message if connection fails
    console.log(err.message);

    // Stop the application
    process.exit(1);
  }
};

// Export the connectDB function
module.exports = connectDB;