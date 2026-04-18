const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');
const { body, param } = require('express-validator');

// Get all orders
router.get('/orders', OrderController.getAllOrders);

// Get order by ID
router.get('/orders/:orderId', 
    param('orderId').notEmpty().withMessage('Order ID is required'),
    OrderController.getOrderById
);

// Get orders by status
router.get('/orders/status/:status', 
    param('status').isIn(['Pending', 'Processing', 'Delivered', 'Cancelled']),
    OrderController.getOrdersByStatus
);

// Update order status
router.put('/orders/:orderId/status',
    param('orderId').notEmpty(),
    body('status').isIn(['Pending', 'Processing', 'Delivered', 'Cancelled']),
    OrderController.updateOrderStatus
);

module.exports = router;