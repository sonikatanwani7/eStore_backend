const Cart = require("../models/Cart");

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      return res.status(200).json({ cartItems: []});
    }
    res.json(cart);
  } catch (err) {
        console.error(err);
   return res.status(500).send("DB Server Error");

  }
};

const saveCart = async (req, res) => {
  const { cartItems } = req.body;

  if (!Array.isArray(cartItems))
    return res.status(400).send("Cart items not valid");

  if (cartItems.length > 25)
    return res.status(400).send("too many items in the cart. cannot save");
  const allValid = cartItems.every(
    (item) =>
      Number.isInteger(item.productId) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= 10,
  );
  if (!allValid)
    return res.status(400).send("invalid items in the cart. Cart not saved");

  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.userId },
      {
        cartItems: cartItems.map(({ productId, quantity }) => ({
          productId,
          quantity,
        })),
        userId: req.userId,
      },
      { upsert: true, new: true },
    );

    res.json(cart);
  } catch (err) {
    console.error(err);
    return res.status(500).send("DB Server Error");
  }
};

module.exports = { getCart, saveCart };
