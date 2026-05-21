import { createPool } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Database connection pool configuration
// Using connection pooling for better performance and resource management
const pool = createPool({
  // Support both custom DB_* variables and typical Clever Cloud MySQL env vars
  host: process.env.DB_HOST || process.env.MYSQL_HOST || process.env.CC_DB_HOST,
  user: process.env.DB_USER || process.env.MYSQL_USER || process.env.CC_DB_USER,
  password: process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || process.env.CC_DB_PASSWORD,
  database: process.env.DB_NAME || process.env.MYSQL_DATABASE || process.env.CC_DB_NAME,
  // Use explicit port if provided, otherwise default MySQL port
  port: process.env.DB_PORT || process.env.MYSQL_PORT || 3306,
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
