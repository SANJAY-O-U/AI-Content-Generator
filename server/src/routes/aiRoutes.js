import express from "express";
import { generateAIContent } from "../controllers/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/ai/generate
 * @desc    Generate AI content using Google Gemini
 * @access  Private
 */
router.post("/generate", authMiddleware, generateAIContent);

export default router;