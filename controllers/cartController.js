// Import User model
const User = require("../models/User");

// Import Product model
const Product = require("../models/Products");

// Add Cart API
exports.addCart = async (req, res) => {

  try {

    // Get userId, productId and quantity from request body
    const { userId, productId, quantity } = req.body;

    // Check if userId and productId are provided
    if (!userId || !productId)
      return res.status(400).json({ message: "Missing data" });

    // Find user and get product details from cart
    const user = await User.findById(userId).populate("cart.product");

    // Find product by productId
    const product = await Product.findById(productId);

    // If product is not found
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    // Check if product already exists in cart
    const item = user.cart.find(
      x => x.product._id.toString() === productId
    );

    // If product is already in cart
    if (item) {

      // Increase quantity
      item.quantity += quantity || 1;

    } else {

      // Add new product to cart
      user.cart.push({
        product: productId,
        quantity: quantity || 1
      });

    }

    // Save updated cart
    await user.save();

    // Send updated cart
    res.status(201).json(user.cart);

  } catch (err) {

    // Handle server error
    res.status(500).json({ message: err.message });

  }

};

// Remove Cart API
exports.removeCart = async (req, res) => {

  try {

    // Get userId and productId from request body
    const { userId, productId } = req.body;

    // Check if required fields are present
    if (!userId || !productId)
      return res.status(400).json({ message: "Missing data" });

    // Find user by ID
    const user = await User.findById(userId);

    // Remove selected product from cart
    user.cart = user.cart.filter(
      item => item.product.toString() !== productId
    );

    // Save updated cart
    await user.save();

    // Send updated cart
    res.status(201).json(user.cart);

  } catch (err) {

    // Handle server error
    res.status(500).json({ message: err.message });

  }

};

// View Cart API
exports.viewCart = async (req, res) => {

  try {

    // Get userId from query
    const { userId } = req.query;

    // Find user and get product details
    const user = await User.findById(userId).populate("cart.product");

    // Send cart details
    res.status(200).json(user.cart);

  } catch (err) {

    // Handle server error
    res.status(500).json({ message: err.message });

  }

};