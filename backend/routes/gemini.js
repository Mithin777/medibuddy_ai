
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;

    const prompt = `
You are Medi-BuddyAi, a reliable health assistant.

Rules:
- Answer in numbered points
- Short and clear points
- Simple student-friendly language
- Do NOT use paragraphs

After answering, also decide:
- classification: Accurate | Misleading | Harmful
- provide 2 trustworthy sources (WHO, CDC, Mayo Clinic, NHS)

Respond ONLY in valid JSON:

{
  "answer": "string",
  "sources": ["url1", "url2"],
  "classification": "Accurate | Misleading | Harmful"
}

Question:
${question}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    // Gemini sometimes returns text — parse safely
    let parsed;
    try {
      parsed = JSON.parse(response.text);
    } catch {
      parsed = {
        answer: response.text,
        sources: [],
        classification: "Not classified"
      };
    }

    res.json(parsed);

  } catch (err) {
    console.error("Gemini Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;



// const express = require("express");
// const { GoogleGenAI } = require("@google/genai");

// const router = express.Router();

// // Initialize Gemini client
// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY
// });
// router.post("/ask", async (req, res) => {
//   try {
//     const { question } = req.body;

//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash",
//       contents: question,
//     });

//     res.json({ answer: response.text });
//   } catch (err) {
//     console.error("Gemini Error:", err.message);
//     res.status(500).json({ error: err.message });
//   }
// });



// module.exports = router;


// router.post("/ask", async (req, res) => {
//   const { question } = req.body;

//   const systemPrompt = `
// You are Medi-BuddyAi, an expert in reliable health information.

// Your tasks:
// 1. Answer the user's question using accurate, evidence-based health knowledge.
// 2. Provide 2–3 relevant trustworthy website links (WHO, CDC, Mayo Clinic, NHS, etc.).
// 3. Classify the information into one of: "Accurate", "Misleading", "Harmful".
// 4. Output JSON strictly in the following format:

// {
//   "answer": "string",
//   "sources": ["url1", "url2", "url3"],
//   "classification": "Accurate | Misleading | Harmful"
// }

// If unsure about the accuracy, lean toward "Misleading" and warn the user.
// Return ONLY the JSON with no extra commentary.
// `;

//   let attempts = 0;
//   const maxAttempts = 3;

//   while (attempts < maxAttempts) {
//     try {
//       const response = await ai.models.generateContent({
//         model: "gemini-2.5-flash",
//         contents: `${systemPrompt}\n\nUser question: ${question}`, // ✅ FIX
//       });

//       const text = response.text;
//       console.log("Raw Gemini output:", text);

//       // Extract JSON safely
//       const jsonMatch = text.match(/\{[\s\S]*\}/);
//       if (!jsonMatch) {
//         return res.status(500).json({
//           error: "Invalid AI response format",
//         });
//       }

//       const parsed = JSON.parse(jsonMatch[0]);
//       return res.json(parsed);

//     } catch (error) {
//       if (error?.status === 503) {
//         attempts++;
//         await new Promise(r => setTimeout(r, 2000 * attempts));
//       } else {
//         console.error("Gemini API Error:", error.message);
//         return res.status(500).json({
//           error: error.message,
//         });
//       }
//     }
//   }

//   res.status(503).json({
//     error: "Gemini AI is busy right now. Please try again later.",
//   });
// });



