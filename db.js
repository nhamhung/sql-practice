export const SCHEMA_SQL = `
-- A tiny online shop
CREATE TABLE customers (
    id         SERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(100) UNIQUE NOT NULL,
    country    VARCHAR(50),
    created_at DATE DEFAULT CURRENT_DATE
);

CREATE TABLE products (
    id       SERIAL PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price    NUMERIC(10,2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE orders (
    id          SERIAL PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES customers(id),
    order_date  DATE NOT NULL,
    status      VARCHAR(20) DEFAULT 'pending'
);

CREATE TABLE order_items (
    order_id   INT REFERENCES orders(id) ON DELETE CASCADE,
    product_id INT REFERENCES products(id),
    quantity   INT NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
);
INSERT INTO customers (name, email, country, created_at) VALUES
('Alice Tan',   'alice@example.com', 'Singapore', '2026-01-10'),
('Bao Nguyen',  'bao@example.com',   'Vietnam',   '2026-02-03'),
('Chloe Lim',   'chloe@example.com', 'Singapore', '2026-03-15'),
('David Lee',   'david@example.com', 'Malaysia',  '2026-04-20'),
('Emma Wong',   'emma@example.com',  'Vietnam',   '2026-05-01');

INSERT INTO products (name, category, price) VALUES
('Laptop',     'Electronics', 1200.00),
('Headphones', 'Electronics',  150.00),
('Desk Chair', 'Furniture',    250.00),
('Notebook',   'Stationery',     5.50),
('Pen Set',    'Stationery',    12.00),
('Monitor',    'Electronics',  300.00);

INSERT INTO orders (customer_id, order_date, status) VALUES
(1, '2026-06-01', 'shipped'),
(1, '2026-07-12', 'delivered'),
(2, '2026-06-15', 'delivered'),
(3, '2026-08-02', 'pending'),
(4, '2026-08-20', 'cancelled'),
(2, '2026-09-05', 'shipped');

INSERT INTO order_items (order_id, product_id, quantity) VALUES
(1, 1, 1), (1, 2, 1),
(2, 4, 10), (2, 5, 2),
(3, 3, 1), (3, 6, 2),
(4, 2, 2),
(5, 1, 1),
(6, 4, 3), (6, 6, 1);
`;
