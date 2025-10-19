import express from "express";
import { addVital, getVitals } from "../controllers/vitalController.js";
import protect from "../middlewares/authMiddleware.js";
// import { protect } from "../middleware/authMiddleware.js"; // your JWT middleware

const router = express.Router();

router.post("/vitals/addVitals", protect, addVital);
router.get("/vitals/getVitals", protect, getVitals);

export default router;
