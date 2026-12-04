
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import { getUserProgress } from "../controllers/progressController.js";

const router = express.Router();

router.get("/", authMiddleware, getUserProgress);

export default router;
