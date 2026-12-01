const mongoose = require("mongoose");

//creating cart model related to product model
const cartSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  quantity: {
    type: Number,
    default: 1
  }
});

//creating user model where username ,email and password is require
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user"
    },
    cart: [cartSchema]
  },
  {
    timestamps: true
  }
);
//export User model
module.exports = mongoose.model("User", userSchema);