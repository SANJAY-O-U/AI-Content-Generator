import History from "../models/History.js";
import generateContent from "../utils/gemini.js";

/**
 * @desc Generate AI Content
 * @route POST /api/ai/generate
 * @access Private
 */
export const generateAIContent = async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required.",
      });
    }

    // Generate content using Gemini
    const aiResponse = await generateContent(prompt.trim());

    // Save to history
    const history = await History.create({
      user: req.user.id,
      prompt: prompt.trim(),
      response: aiResponse,
    });

    return res.status(200).json({
      success: true,
      message: "Content generated successfully.",
      data: {
        _id: history._id,
        prompt: history.prompt,
        response: history.response,
        createdAt: history.createdAt,
      },
    });
  } catch (error) {
    console.error("AI Generation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI content.",
    });
  }
};