import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    prompt: {
      type: String,
      required: [true, "Prompt is required"],
      trim: true,
      maxlength: [5000, "Prompt cannot exceed 5000 characters"],
    },

    response: {
      type: String,
      required: [true, "AI response is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Fetch newest history first by default
historySchema.index({ createdAt: -1 });

export default mongoose.model("History", historySchema);