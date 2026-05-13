import express from "express";
import {
  generateToken,
  getMyTokens,
  nextToken,
} from "../controllers/tokenController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/generate", protect, generateToken);

// TEMPORARY remove protect only if debugging
router.get("/my", protect, getMyTokens);

// later restore this:
// router.get("/my", protect, getMyTokens);

router.post("/next", protect, nextToken);

export default router;