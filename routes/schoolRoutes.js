import express from "express";
import {
  addSchoolValidation,
  listSchoolsValidation,
} from "../middleware/validate.js";
import { addSchool, listSchools } from "../controllers/schoolController.js";

const router = express.Router();

// POST /addSchool - Add a new school
// Validates: name, address, latitude, longitude required
// Latitude: -90 to 90, Longitude: -180 to 180
router.post("/addSchool", addSchoolValidation, addSchool);

// GET /listSchools - List all schools sorted by distance
// Query parameters: latitude, longitude (optional but recommended for distance sorting)
router.get("/listSchools", listSchoolsValidation, listSchools);

export default router;
