import pool from '../config/db.js';

// Haversine formula to calculate distance between two points on Earth
// @param {number} lat1 - Latitude of point 1 in degrees
// @param {number} lon1 - Longitude of point 1 in degrees
// @param {number} lat2 - Latitude of point 2 in degrees
// @param {number} lon2 - Longitude of point 2 in degrees
// @returns {number} Distance in kilometers
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers

  // Convert latitude and longitude from degrees to radians
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  // Haversine formula
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Distance in kilometers
  return R * c;
};

// Helper function to convert degrees to radians
const toRadians = (degrees) => {
  return degrees * (Math.PI / 180);
};

// Add a new school to the database
export const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // Insert school into database
    const [result] = await pool.query(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, latitude, longitude]
    );

    res.status(201).json({
      success: true,
      message: 'School added successfully',
      schoolId: result.insertId,
    });
  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add school',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// List all schools sorted by distance from a given point
export const listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    // Fetch all schools from database
    const [schools] = await pool.query('SELECT * FROM schools');

    // Calculate distance for each school and add distance property
    const schoolsWithDistance = schools.map(school => {
      const distance = calculateDistance(
        latitude,
        longitude,
        school.latitude,
        school.longitude
      );
      return {
        ...school,
        distance: distance,
      };
    });

    // Sort schools by distance (nearest first)
    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    res.json({
      success: true,
      count: schoolsWithDistance.length,
      schools: schoolsWithDistance,
    });
  } catch (error) {
    console.error('Error listing schools:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to list schools',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};