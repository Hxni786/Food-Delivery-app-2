const OrderModel = require('../models/orderModel');
const { validationResult } = require('express-validator');

class OrderController {
    // Get all orders
    static async getAllOrders(req, res) {
        try {
            const orders = await OrderModel.getAllOrders();
            res.status(200).json({
                success: true,
                count: orders.length,
                data: orders
            });
        } catch (error) {
            console.error('Error fetching orders:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching orders',
                error: error.message
            });
        }
    }

    // Get single order by ID
    static async getOrderById(req, res) {
        try {
            const { orderId } = req.params;
            const order = await OrderModel.getOrderById(orderId);
            
            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: 'Order not found'
                });
            }
            
            res.status(200).json({
                success: true,
                data: order
            });
        } catch (error) {
            console.error('Error fetching order:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching order details',
                error: error.message
            });
        }
    }

    // Get orders by status
    static async getOrdersByStatus(req, res) {
        try {
            const { status } = req.params;
            const validStatuses = ['Pending', 'Processing', 'Delivered', 'Cancelled'];
            
            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid status'
                });
            }
            
            const orders = await OrderModel.getOrdersByStatus(status);
            res.status(200).json({
                success: true,
                count: orders.length,
                data: orders
            });
        } catch (error) {
            console.error('Error fetching orders by status:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching orders',
                error: error.message
            });
        }
    }

    // Update order status
    static async updateOrderStatus(req, res) {
        try {
            const { orderId } = req.params;
            const { status } = req.body;
            
            const validStatuses = ['Pending', 'Processing', 'Delivered', 'Cancelled'];
            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid status'
                });
            }
            
            const updated = await OrderModel.updateOrderStatus(orderId, status);
            
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    message: 'Order not found'
                });
            }
            
            res.status(200).json({
                success: true,
                message: 'Order status updated successfully'
            });
        } catch (error) {
            console.error('Error updating order status:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating order status',
                error: error.message
            });
        }
    }
}

module.exports = OrderController;