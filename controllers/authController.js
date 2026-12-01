// Import User model
const User = require("../models/User");

// Import bcrypt for password hashing
const bcrypt = require("bcryptjs");

// Import jwt for token generation
const jwt = require("jsonwebtoken");


// Signup API
exports.signup = async (req, res) => {

  try {

    // Get username, email and password from request body
    const { username, email, password } = req.body;


    // Check if user already exists
    const exists = await User.findOne({ email });


    // If user exists return error
    if (exists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }


    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);


    // Create new user with hashed password
    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });


    // Send response
    res.status(201).json({
      message: "User registered successfully",
      user
    });


  } catch (err) {

    // Handle server error
    res.status(500).json({
      message: err.message
    });

  }

};



// Login API
exports.login = async (req, res) => {

  try {


    // Get email and password from request body
    const { email, password } = req.body;


    // Find user by email
    const user = await User.findOne({ email });


    // If user not found
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }


    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );


    // If password does not match
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }


    // Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30m"
      }
    );


    // Send token and user details
    res.status(200).json({

      message: "Login successful",

      token: token,

      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }

    });


  } catch (err) {


    // Handle server error
    res.status(500).json({
      message: err.message
    });


  }

};