-- Create the schools table
CREATE TABLE IF NOT EXISTS schools (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert sample data for testing
-- INSERT INTO schools (name, address, latitude, longitude) VALUES
-- ('Example School', '123 Main St', 40.7128, -74.0060),
-- ('Another School', '456 Oak Ave', 40.7589, -73.9851);