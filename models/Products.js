//import mongoose
const mongoose = require("mongoose");

//creating product model
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    description: String,
    price: {
      type: Number,
      required: true
    },
    stockQuantity: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

//export product model
module.exports = mongoose.model("Product", productSchema);