import express from "express";
import {
  getHistory,
  deleteHistory,
} from "../controllers/historyController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   GET /api/history
 * @desc    Get logged-in user's generation history
 * @access  Private
 */
router.get("/", authMiddleware, getHistory);

/**
 * @route   DELETE /api/history/:id
 * @desc    Delete a history item
 * @access  Private
 */
router.delete("/:id", authMiddleware, deleteHistory);

export default router;