import { createPool } from "mysql2/promise";

// Database connection pool configuration
// Using connection pooling for better performance and resource management
const pool = createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  connectionLimit: 10, // Maximum number of connections at any time
  waitForConnections: true, // Wait for connection instead of throwing error
  queueLimit: 0, // Unlimited queue
});

pool
  .getConnection()
  .then((connection) => {
    console.log("Connected to MySQL database!!");
    return connection;
  })
  .catch((err) => {
    console.error(err.message);
  });

export default pool;
