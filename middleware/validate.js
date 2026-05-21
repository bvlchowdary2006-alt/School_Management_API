import { body, query } from 'express-validator';

// Validation rules for adding a school
// Ensures all required fields are present and validates latitude/longitude ranges
export const addSchoolValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('School name is required'),

  body('address')
    .trim()
    .notEmpty()
    .withMessage('School address is required'),

  body('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be a number between -90 and 90'),

  body('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be a number between -180 and 180'),

  // Custom validator to check for numeric values
  body('latitude')
    .toFloat(),

  body('longitude')
    .toFloat(),
];

// Validation rules for listing schools
// Ensures latitude and longitude query parameters are valid numbers within range
export const listSchoolsValidation = [
  query('latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be a number between -90 and 90')
    .toFloat(),

  query('longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be a number between -180 and 180')
    .toFloat(),
];