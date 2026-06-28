import mongoose from "mongoose";
import History from "../models/History.js";

/**
 * @desc Get Logged-in User History
 * @route GET /api/history
 * @access Private
 */
export const getHistory = async (req, res) => {
  try {
    const history = await History.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    console.error("Get History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch history.",
    });
  }
};

/**
 * @desc Delete History Item
 * @route DELETE /api/history/:id
 * @access Private
 */
export const deleteHistory = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid history ID.",
      });
    }

    // Find history item
    const history = await History.findById(id);

    if (!history) {
      return res.status(404).json({
        success: false,
        message: "History not found.",
      });
    }

    // Ensure ownership
    if (history.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this history.",
      });
    }

    await History.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "History deleted successfully.",
    });
  } catch (error) {
    console.error("Delete History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete history.",
    });
  }
};