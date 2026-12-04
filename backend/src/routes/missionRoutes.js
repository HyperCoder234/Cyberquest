
import express from "express";

import {
  getAllMissions,
  getMissionBySlug,
  createMission,
  updateMission,
  deleteMission,
} from "../controllers/missionController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public mission routes
router.get("/", getAllMissions);
router.get("/:slug", getMissionBySlug);

// Admin-only mission management routes
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createMission
);

router.patch(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateMission
);

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteMission
);

export default router;
