const { pool } = require('../config/database');

class OrderModel {
    static async getAllOrders() {
        const [rows] = await pool.query(
            'SELECT * FROM orders ORDER BY order_date DESC'
        );
        return rows;
    }

    static async getOrderById(orderId) {
        const [rows] = await pool.query(
            'SELECT * FROM orders WHERE order_id = ?',
            [orderId]
        );
        
        if (rows.length === 0) return null;
        
        // Get order items
        const [items] = await pool.query(
            'SELECT * FROM order_items WHERE order_id = ?',
            [orderId]
        );
        
        return {
            ...rows[0],
            items: items
        };
    }

    static async getOrdersByStatus(status) {
        const [rows] = await pool.query(
            'SELECT * FROM orders WHERE status = ? ORDER BY order_date DESC',
            [status]
        );
        return rows;
    }

    static async getOrdersByDateRange(startDate, endDate) {
        const [rows] = await pool.query(
            'SELECT * FROM orders WHERE order_date BETWEEN ? AND ? ORDER BY order_date DESC',
            [startDate, endDate]
        );
        return rows;
    }

    static async updateOrderStatus(orderId, status) {
        const [result] = await pool.query(
            'UPDATE orders SET status = ? WHERE order_id = ?',
            [status, orderId]
        );
        return result.affectedRows > 0;
    }
}

module.exports = OrderModel;