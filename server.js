// Load environment variables from the .env file
require("dotenv").config();

// Import Express and database connection
const express = require("express");
const connectDB = require("./config/db");

// Connect to the database
connectDB();

// Create an Express application
const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Authentication routes
app.use("/api", require("./routes/authRoutes"));

// Cart routes
app.use("/api/product", require("./routes/cartRoutes"));

// Product (Admin) routes
app.use("/api/admin", require("./routes/productRoutes"));

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to Ecommerce API");
});

// Set the server port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});