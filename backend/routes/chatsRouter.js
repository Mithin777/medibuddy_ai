// backend/routes/chatsRouter.js
const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const authMiddleware = require("../middleware/authmiddleware");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Health check
router.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Chats router is working" });
});

// GET user's chats
router.get("/", authMiddleware, async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

// CHAT SUMMARY
router.post("/summary", authMiddleware, async (req, res) => {
  try {
    const limit = Math.min(Number(req.body?.limit) || 20, 20);

    const chats = await Chat.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(limit);

    if (!chats.length) {
      return res.json({
        summary: "No chat history available to summarize.",
        type: "empty"
      });
    }

    // BASIC SUMMARY (fallback or no key)
    const buildBasicSummary = () => {
      const topics = chats.map(c =>
        (c.userMessage || "")
          .toLowerCase()
          .split(" ")
          .slice(0, 3)
          .join(" ")
      );

      return {
        summary: `Recent chat activity includes ${chats.length} conversations covering topics like: ${[...new Set(topics)]
          .slice(0, 5)
          .join(", ")}.`,
        type: "basic"
      };
    };

    if (!process.env.GEMINI_API_KEY) {
      return res.json(buildBasicSummary());
    }

    // Prepare safe prompt (TRIM CONTENT)
    const conversationText = chats
      .map((c, i) => {
        const q = (c.userMessage || "").slice(0, 300);
        const a = (c.aiMessage || "").slice(0, 300);
        return `Q${i + 1}: ${q}\nA${i + 1}: ${a}`;
      })
      .join("\n\n");

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
      });

      const prompt = `
Summarize the following chat history in 4–6 sentences.
Focus on:
- Main health topics
- Advice given
- Any warnings
- Overall tone

${conversationText}
`;

      const result = await model.generateContent(prompt);

      const text =
        result?.response?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        return res.json(buildBasicSummary());
      }

      return res.json({
        summary: text.trim(),
        type: "ai"
      });

    } catch (geminiError) {
      console.error("Gemini failed:", geminiError.message);
      return res.json({
        ...buildBasicSummary(),
        type: "basic_fallback"
      });
    }
  } catch (err) {
    console.error("Summary generation error:", err);
    return res.status(500).json({
      error: "Failed to summarize chats"
    });
  }
});

module.exports = router;
