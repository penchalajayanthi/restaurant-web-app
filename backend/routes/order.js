const router = require("express").Router();
const Order = require("../models/Order");
// Place order
router.post("/", async (req, res) => {
   console.log("Incoming Order:", req.body);
  const order = new Order(req.body);
  await order.save();
   console.log("Saved Order:", order);
  res.json("Order Placed");
});
// Get user orders
router.get("/:userId", async (req, res) => {
  const orders = await Order.find({ userId: req.params.userId });
  res.json(orders);
});

module.exports = router;