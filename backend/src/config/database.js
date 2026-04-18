const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

// Database initialization
const initDatabase = async () => {
    try {
        // Create database if not exists
        await promisePool.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        await promisePool.query(`USE ${process.env.DB_NAME}`);
        
        // Create orders table
        await promisePool.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT PRIMARY KEY AUTO_INCREMENT,
                order_id VARCHAR(50) UNIQUE NOT NULL,
                order_date DATETIME NOT NULL,
                total_price DECIMAL(10,2) NOT NULL,
                status ENUM('Pending', 'Processing', 'Delivered', 'Cancelled') DEFAULT 'Pending',
                restaurant_name VARCHAR(255) NOT NULL,
                delivery_address TEXT NOT NULL,
                customer_name VARCHAR(255) NOT NULL,
                customer_phone VARCHAR(20) NOT NULL,
                payment_method VARCHAR(50) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_order_id (order_id),
                INDEX idx_status (status),
                INDEX idx_order_date (order_date)
            )
        `);

        // Create order_items table for detailed items
        await promisePool.query(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INT PRIMARY KEY AUTO_INCREMENT,
                order_id VARCHAR(50),
                item_name VARCHAR(255) NOT NULL,
                quantity INT NOT NULL,
                unit_price DECIMAL(10,2) NOT NULL,
                subtotal DECIMAL(10,2) NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
                INDEX idx_order_id (order_id)
            )
        `);

        console.log('Database initialized successfully');
        
        // Insert sample data
        await insertSampleData();
        
    } catch (error) {
        console.error('Database initialization error:', error);
    }
};

const insertSampleData = async () => {
    try {
        // Check if data exists
        const [rows] = await promisePool.query('SELECT COUNT(*) as count FROM orders');
        
        if (rows[0].count === 0) {
            // Insert sample orders
            const sampleOrders = [
                ['ORD001', '2024-01-15 12:30:00', 25.99, 'Delivered', 'Pizza Hut', '123 Main St, New York, NY 10001', 'John Doe', '+1234567890', 'Credit Card'],
                ['ORD002', '2024-01-18 18:45:00', 42.50, 'Delivered', 'Burger King', '456 Oak Ave, Los Angeles, CA 90210', 'Jane Smith', '+1987654321', 'PayPal'],
                ['ORD003', '2024-01-20 20:15:00', 18.75, 'Delivered', 'Sushi Master', '789 Pine Rd, Chicago, IL 60601', 'Mike Johnson', '+1122334455', 'Credit Card'],
                ['ORD004', '2024-01-22 13:00:00', 35.20, 'Cancelled', 'Taco Bell', '321 Elm St, Houston, TX 77001', 'Sarah Wilson', '+1555666777', 'Debit Card'],
                ['ORD005', '2024-01-25 19:30:00', 29.99, 'Delivered', 'Subway', '654 Maple Dr, Phoenix, AZ 85001', 'Robert Brown', '+1444333222', 'Credit Card'],
                ['ORD006', '2024-01-28 21:00:00', 51.30, 'Processing', 'Dominos', '987 Cedar Ln, Philadelphia, PA 19101', 'Emily Davis', '+1777888999', 'Cash'],
            ];

            for (const order of sampleOrders) {
                await promisePool.query(
                    `INSERT INTO orders (order_id, order_date, total_price, status, restaurant_name, delivery_address, customer_name, customer_phone, payment_method) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    order
                );
                
                // Insert sample order items based on order_id
                const orderId = order[0];
                await insertSampleOrderItems(orderId);
            }
            
            console.log('Sample data inserted successfully');
        }
    } catch (error) {
        console.error('Error inserting sample data:', error);
    }
};

const insertSampleOrderItems = async (orderId) => {
    const itemsMap = {
        'ORD001': [
            ['Large Pepperoni Pizza', 1, 15.99, 15.99],
            ['Garlic Bread', 2, 3.50, 7.00],
            ['Coke (2L)', 1, 3.00, 3.00]
        ],
        'ORD002': [
            ['Whopper Burger', 2, 8.99, 17.98],
            ['French Fries', 3, 3.99, 11.97],
            ['Milkshake', 2, 5.99, 11.98],
            ['Onion Rings', 1, 4.99, 4.99]
        ],
        'ORD003': [
            ['California Roll', 2, 12.99, 25.98],
            ['Miso Soup', 2, 3.99, 7.98],
            ['Green Tea', 1, 2.99, 2.99]
        ],
        'ORD004': [
            ['Crunchwrap Supreme', 2, 5.99, 11.98],
            ['Soft Tacos', 4, 1.99, 7.96],
            ['Nachos BellGrande', 1, 6.99, 6.99],
            ['Baja Blast', 2, 3.99, 7.98]
        ],
        'ORD005': [
            ['Footlong Italian BMT', 2, 8.99, 17.98],
            ['Chocolate Chip Cookie', 3, 1.99, 5.97],
            ['Chips', 2, 1.99, 3.98]
        ],
        'ORD006': [
            ['Large Extravaganza Pizza', 1, 18.99, 18.99],
            ['Chicken Wings', 2, 8.99, 17.98],
            ['Brownie Bites', 2, 4.99, 9.98],
            ['2L Pepsi', 2, 2.99, 5.98]
        ]
    };
    
    const items = itemsMap[orderId] || [];
    for (const item of items) {
        await promisePool.query(
            `INSERT INTO order_items (order_id, item_name, quantity, unit_price, subtotal) 
             VALUES (?, ?, ?, ?, ?)`,
            [orderId, ...item]
        );
    }
};

module.exports = { pool: promisePool, initDatabase };