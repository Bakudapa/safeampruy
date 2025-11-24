const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// POST /api/order
router.post('/', orderController.createOrder);

// GET /api/order
router.get('/', orderController.getAllOrders);

module.exports = router;
