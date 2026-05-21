const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true,
  },

  items: [
    {
      name: String,
      price: Number,
      image: String,
      quantity: Number,
    },
  ],

  total: {
    type: Number,
    required: true,
  },

  date: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model("Order",orderSchema);