CREATE DATABASE IF NOT EXISTS product_showcase;
USE product_showcase;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    short_desc VARCHAR(255),
    long_desc TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES
('Wireless Mouse', 'Electronics', 'Ergonomic wireless mouse', 'Comfortable ergonomic wireless mouse with adjustable DPI.', 25.99, 'https://via.placeholder.com/150'),
('Mechanical Keyboard', 'Electronics', 'RGB mechanical keyboard', 'Durable mechanical keyboard with customizable RGB lighting.', 75.50, 'https://via.placeholder.com/150'),
('Running Shoes', 'Footwear', 'Lightweight running shoes', 'Breathable running shoes designed for comfort and performance.', 60.00, 'https://via.placeholder.com/150'),
('Coffee Maker', 'Home Appliances', 'Automatic coffee maker', 'Brew coffee automatically with programmable settings.', 120.00, 'https://via.placeholder.com/150'),
('Yoga Mat', 'Fitness', 'Eco-friendly yoga mat', 'Non-slip, eco-friendly yoga mat suitable for all exercises.', 30.00, 'https://via.placeholder.com/150'),
('Smartwatch', 'Electronics', 'Fitness tracking smartwatch', 'Smartwatch with heart rate monitor and notifications.', 150.00, 'https://via.placeholder.com/150'),
('Backpack', 'Accessories', 'Durable travel backpack', 'Water-resistant backpack with multiple compartments.', 45.00, 'https://via.placeholder.com/150'),
('Blender', 'Home Appliances', 'High-speed blender', 'Blend smoothies and sauces easily with this high-speed blender.', 80.00, 'https://via.placeholder.com/150'),
('Sunglasses', 'Accessories', 'UV protection sunglasses', 'Stylish sunglasses with full UV protection.', 35.00, 'https://via.placeholder.com/150'),
('Desk Lamp', 'Home Appliances', 'LED desk lamp', 'Adjustable LED desk lamp with multiple brightness levels.', 20.00, 'https://via.placeholder.com/150');

INSERT INTO enquiries (product_id, name, email, phone, message) VALUES
(1, 'Alice Johnson', 'alice@example.com', '1234567890', 'I am interested in buying this mouse.'),
(3, 'Bob Smith', 'bob@example.com', '', 'Do you have this shoe in size 10?');
