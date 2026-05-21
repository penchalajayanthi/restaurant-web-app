const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  category: String,
  subcategory: String,
  description: String,
  stock: Number
});

module.exports = mongoose.model("Product", productSchema);