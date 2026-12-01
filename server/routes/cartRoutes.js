const express = require('express')
const {getCart, saveCart} = require('../controllers/cartController')
const router = express.Router();
const authorizeUser = require('../middlewares/authMiddleware')

router.get('/getcart',authorizeUser,getCart)
router.put('/savecart',authorizeUser,saveCart)

module.exports = router
