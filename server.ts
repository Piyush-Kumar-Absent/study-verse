import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "StudyVerse AI Companion" });
  });

  // AI Chat Assistant endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, subject, currentFocus } = req.body;
      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are StudyVerse, an advanced empathetic AI Study Companion. 
Current student focus: ${subject || currentFocus || "General Academics"}.
Student prompt: "${message}"

Provide a motivating, structured, and clear academic response. Keep it encouraging, concise, and formatted nicely in markdown with bullet points or numbered steps if explaining concepts.`,
      });
      res.json({ reply: response.text });
    } catch (err: any) {
      console.error("AI Chat Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response" });
    }
  });

  // AI Task Prioritization 2.0 endpoint
  app.post("/api/ai/prioritize", async (req, res) => {
    try {
      const { projectTitle, deadline, complexity } = req.body;
      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Break down the study project "${projectTitle}" (Deadline: ${deadline || "Upcoming"}, Complexity: ${complexity || "Medium"}) into 4 to 6 actionable micro-tasks using Smart Prioritization 2.0 neuroscience principles.

Return ONLY a JSON array of objects with keys: "id" (string), "title" (string), "xp" (number between 50 and 200), "estimatedMins" (number), "category" ("Deep Work" | "Review" | "Practice").
Example format:
[
  {"id": "task-1", "title": "Outline core concepts", "xp": 100, "estimatedMins": 25, "category": "Deep Work"}
]
Do not include markdown code block formatting like \`\`\`json. Return raw JSON array.`,
      });
      
      let cleanText = (response.text || "[]").trim();
      if (cleanText.startsWith("```json")) {
        cleanText = cleanText.replace(/```json/g, "").replace(/```/g, "").trim();
      } else if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/```/g, "").trim();
      }
      
      const tasks = JSON.parse(cleanText);
      res.json({ tasks });
    } catch (err: any) {
      console.error("AI Prioritize Error:", err);
      res.status(500).json({ error: err.message || "Failed to prioritize tasks" });
    }
  });

  // AI Study Plan Generator endpoint
  app.post("/api/ai/plan", async (req, res) => {
    try {
      const { subject, examDate, currentLevel, dailyHours } = req.body;
      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Create a custom study roadmap for "${subject}".
Exam Date / Goal: ${examDate || "In 2 weeks"}
Current Level: ${currentLevel || "Intermediate"}
Daily Study Budget: ${dailyHours || "2"} hours

Return a motivating summary paragraph followed by a 4-phase milestone roadmap. Format clearly in markdown.`,
      });
      res.json({ plan: response.text });
    } catch (err: any) {
      console.error("AI Plan Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate study plan" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
