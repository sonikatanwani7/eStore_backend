const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  cartItems: [{
    productId:{
    type: Number,
    required: true,
    },
    quantity:{
    type: Number,
    required: true,
    min:1,
    default:1,
    }
  }],
  userId: {
    type: String,
    required: true,
    unique:true
  },
      _id: false
},
{ timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);
