const Product = require("../models/Products"); // Import Product model

// Add a new product
exports.addProduct = async (req, res) => {
  try {
    // Get product details from request body
    const { name, brand, description, price, stockQuantity } = req.body;

    // Check if product already exists
    const exists = await Product.findOne({ name });

    if (exists)
      return res.status(400).json({ message: "Product already exists" });

    // Create a new product
    const product = await Product.create({
      name,
      brand,
      description,
      price,
      stockQuantity
    });

    // Return created product
    res.status(201).json(product);

  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: err.message });
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    // Fetch products sorted by latest
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json(products);

  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: err.message });
  }
};

// Update product details
exports.updateProduct = async (req, res) => {
  try {
    // Find product by ID
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    // Store only fields that need updating
    const updatedFields = {};

    const fields = [
      "name",
      "brand",
      "description",
      "price",
      "stockQuantity"
    ];

    // Copy provided fields into updatedFields object
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        updatedFields[field] = req.body[field];
      }
    });

    // Update product and return updated document
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json(updated);

  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: err.message });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    // Find and delete product by ID
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(400).json({ message: "Product not found" });

    // Return success message
    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: err.message });
  }
};