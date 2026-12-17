// Each exercise: the student's result is compared to the solution's result.
// ordered: true  -> row order must match (the question asks for sorting)
// ordered: false -> any row order is accepted
export const EXERCISES = [
  // ---------- 1. SELECT ----------
  {
    level: "1. SELECT",
    title: "See every product",
    task: "Show <b>all columns</b> of the <code>products</code> table.",
    hint: "Use <code>SELECT *</code> to get every column.",
    solution: "SELECT * FROM products;",
    ordered: false,
  },
  {
    level: "1. SELECT",
    title: "Pick some columns",
    task: "Show only the <code>name</code> and <code>email</code> of every customer.",
    hint: "List the columns after SELECT, separated by a comma.",
    solution: "SELECT name, email FROM customers;",
    ordered: false,
  },
  {
    level: "1. SELECT",
    title: "No duplicates",
    task: "Show the list of <b>different</b> countries our customers come from (each country only once).",
    hint: "<code>SELECT DISTINCT ...</code>",
    solution: "SELECT DISTINCT country FROM customers;",
    ordered: false,
  },

  // ---------- 2. WHERE ----------
  {
    level: "2. WHERE",
    title: "Customers from Vietnam",
    task: "Show the <code>name</code> of customers whose country is <b>Vietnam</b>.",
    hint: "Text values go in single quotes: <code>WHERE country = 'Vietnam'</code>",
    solution: "SELECT name FROM customers WHERE country = 'Vietnam';",
    ordered: false,
  },
  {
    level: "2. WHERE",
    title: "Cheap products",
    task: "Show the <code>name</code> and <code>price</code> of products that cost <b>less than 100</b>.",
    hint: "Numbers don't need quotes: <code>WHERE price &lt; 100</code>",
    solution: "SELECT name, price FROM products WHERE price < 100;",
    ordered: false,
  },
  {
    level: "2. WHERE",
    title: "Two conditions",
    task: "Show the <code>name</code> and <code>price</code> of <b>Electronics</b> products that cost <b>more than 200</b>.",
    hint: "Combine conditions with <code>AND</code>.",
    solution: "SELECT name, price FROM products WHERE category = 'Electronics' AND price > 200;",
    ordered: false,
  },
  {
    level: "2. WHERE",
    title: "One of several values",
    task: "Show the <code>name</code> and <code>country</code> of customers from <b>Singapore or Malaysia</b>.",
    hint: "Use <code>OR</code>, or <code>WHERE country IN ('Singapore', 'Malaysia')</code>.",
    solution: "SELECT name, country FROM customers WHERE country IN ('Singapore', 'Malaysia');",
    ordered: false,
  },

  // ---------- 3. ORDER BY / LIMIT ----------
  {
    level: "3. ORDER BY & LIMIT",
    title: "Most expensive first",
    task: "Show the <code>name</code> and <code>price</code> of all products, sorted from the <b>highest price to the lowest</b>.",
    hint: "<code>ORDER BY price DESC</code> (DESC = descending).",
    solution: "SELECT name, price FROM products ORDER BY price DESC;",
    ordered: true,
  },
  {
    level: "3. ORDER BY & LIMIT",
    title: "Top 3 cheapest",
    task: "Show the <code>name</code> and <code>price</code> of the <b>3 cheapest</b> products, cheapest first.",
    hint: "Sort ascending (<code>ASC</code>), then add <code>LIMIT 3</code>.",
    solution: "SELECT name, price FROM products ORDER BY price ASC LIMIT 3;",
    ordered: true,
  },

  // ---------- 4. Aggregate functions ----------
  {
    level: "4. COUNT, SUM, AVG, MIN, MAX",
    title: "How many customers?",
    task: "Count how many customers there are. The result should be one number.",
    hint: "<code>SELECT COUNT(*) FROM ...</code>",
    solution: "SELECT COUNT(*) FROM customers;",
    ordered: false,
  },
  {
    level: "4. COUNT, SUM, AVG, MIN, MAX",
    title: "Highest and lowest price",
    task: "Show the <b>highest</b> and the <b>lowest</b> product price (two columns, in that order).",
    hint: "<code>MAX(price)</code> and <code>MIN(price)</code>",
    solution: "SELECT MAX(price), MIN(price) FROM products;",
    ordered: false,
  },
  {
    level: "4. COUNT, SUM, AVG, MIN, MAX",
    title: "Average price",
    task: "Show the <b>average</b> price of all products.",
    hint: "<code>AVG(price)</code>",
    solution: "SELECT AVG(price) FROM products;",
    ordered: false,
  },

  // ---------- 5. GROUP BY ----------
  {
    level: "5. GROUP BY",
    title: "Customers per country",
    task: "For each <code>country</code>, show the country and <b>how many customers</b> live there.",
    hint: "<code>SELECT country, COUNT(*) FROM customers GROUP BY country;</code> — the column you group by goes in SELECT too.",
    solution: "SELECT country, COUNT(*) FROM customers GROUP BY country;",
    ordered: false,
  },
  {
    level: "5. GROUP BY",
    title: "Products per category",
    task: "For each <code>category</code>, show the category and the <b>number of products</b> in it.",
    hint: "Same idea as the last one, on the <code>products</code> table.",
    solution: "SELECT category, COUNT(*) FROM products GROUP BY category;",
    ordered: false,
  },
  {
    level: "5. GROUP BY",
    title: "Average price per category",
    task: "For each <code>category</code>, show the category and the <b>average price</b> of its products.",
    hint: "Use <code>AVG(price)</code> with <code>GROUP BY category</code>.",
    solution: "SELECT category, AVG(price) FROM products GROUP BY category;",
    ordered: false,
  },

  // ---------- 6. JOIN ----------
  {
    level: "6. JOIN",
    title: "Who placed each order?",
    task: "Show each order's <code>id</code> together with the <b>name of the customer</b> who placed it.",
    hint: "<code>FROM orders JOIN customers ON customers.id = orders.customer_id</code>",
    solution: "SELECT orders.id, customers.name FROM orders JOIN customers ON customers.id = orders.customer_id;",
    ordered: false,
  },
  {
    level: "6. JOIN",
    title: "What is in each order?",
    task: "Show the <code>order_id</code>, the <b>product name</b>, and the <code>quantity</code> for every row of <code>order_items</code>.",
    hint: "Join <code>order_items</code> to <code>products</code> on <code>products.id = order_items.product_id</code>.",
    solution: "SELECT order_items.order_id, products.name, order_items.quantity FROM order_items JOIN products ON products.id = order_items.product_id;",
    ordered: false,
  },
  {
    level: "6. JOIN",
    title: "Delivered orders",
    task: "Show the order <code>id</code> and <b>customer name</b> for orders whose status is <b>'delivered'</b>.",
    hint: "A JOIN can be followed by a WHERE.",
    solution: "SELECT orders.id, customers.name FROM orders JOIN customers ON customers.id = orders.customer_id WHERE orders.status = 'delivered';",
    ordered: false,
  },

  // ---------- 7. JOIN + GROUP BY ----------
  {
    level: "7. JOIN + GROUP BY",
    title: "Orders per customer",
    task: "For each customer who has ordered, show their <b>name</b> and <b>how many orders</b> they placed.",
    hint: "Join <code>customers</code> and <code>orders</code>, then <code>GROUP BY customers.name</code>.",
    solution: "SELECT customers.name, COUNT(*) FROM customers JOIN orders ON orders.customer_id = customers.id GROUP BY customers.name;",
    ordered: false,
  },
  {
    level: "7. JOIN + GROUP BY",
    title: "Units sold per product",
    task: "For each product that has been ordered, show the <b>product name</b> and the <b>total quantity</b> sold.",
    hint: "Join <code>order_items</code> and <code>products</code>, use <code>SUM(order_items.quantity)</code>, group by product name.",
    solution: "SELECT products.name, SUM(order_items.quantity) FROM order_items JOIN products ON products.id = order_items.product_id GROUP BY products.name;",
    ordered: false,
  },
];
