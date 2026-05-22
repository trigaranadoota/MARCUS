import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini Client to avoid crashing if the key is empty
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Analyze Context Shift (Detect -> Wait -> Analyze -> Act)
app.post("/api/analyze-context", async (req, res) => {
  const { currentGoal, activeContext } = req.body;

  if (!currentGoal || !activeContext) {
    return res.status(400).json({ error: "Missing currentGoal or activeContext parameters." });
  }

  const client = getGeminiClient();

  // If Gemini is not set up, run a realistic local heuristic analyzer to maintain 100% usability.
  if (!client) {
    console.warn("GEMINI_API_KEY is missing or placeholder. Running Simulated MARCUS Heuristic.");
    const evaluation = simulateMarcusAnalysis(currentGoal, activeContext);
    return res.json({
      ...evaluation,
      engine: "MARCUS Simulated Heuristics (Configure API Key for AI Real-time Neural Analysis)"
    });
  }

  try {
    const prompt = `You are MARCUS (Monitor & Analyze Real-time Context for User Success), a highly advanced, ultra-futuristic, yet realistic personal productivity AI.
Your purpose is to evaluate whether a user's current browser tab or window is distracting them from their active goal.

User's High-Level Goal: "${currentGoal}"
User's Spanned Context (Active Window):
- Type: ${activeContext.type}
- Name: ${activeContext.name} (e.g., Google Chrome, VS Code)
- Title: "${activeContext.title}" (e.g., "React Documentation", "Cute puppy videos")
- URL: "${activeContext.url || "N/A"}"

Perform a critical, context-aware analysis:
1. Re-evaluate if this context aligns with or supports the goal. (e.g., if their goal is "coding" and they are watching a coding tutorial, it IS related/productive. If they are watching a tech-review, it might be moderately related. If they are on Twitter/Youtube gaming, it is distracting).
2. Rate the relevanceScore from 0 to 100.
3. Determine if they are distracted (isDistracting).
4. Outline your reasoning concisely and realistically.
5. Compose a robotic, ultra-aesthetic, firm but supportive spoken phrase (voiceResponse) that MARCUS will say. State clearly what is wrong but remain encouragement-focused (e.g., "Focus deviation found. VS Code abandoned for YouTube cat compilations. Let us resume the mission."). Keep the response under 15 words.
6. Propose action: 'WARN' (intervene), 'NONE' (productive state).`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are MARCUS. Perform contextual distraction auditing. Output structured JSON matching the requested fields.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isDistracting: {
              type: Type.BOOLEAN,
              description: "Assess if the active app/tab is a non-goal-related distraction."
            },
            relevanceScore: {
              type: Type.INTEGER,
              description: "Relevance alignment of current context relative to the high-level goal, from 0 to 100."
            },
            reasoning: {
              type: Type.STRING,
              description: "A professional, crisp, one-sentence logical analysis of the compatibility between the goal and active context."
            },
            voiceResponse: {
              type: Type.STRING,
              description: "A short verbal warning or feedback spoken directly by MARCUS. Keep it short (under 15 words), aesthetic, and dynamic."
            },
            action: {
              type: Type.STRING,
              description: "Calculated response style: 'WARN' or 'NONE'."
            }
          },
          required: ["isDistracting", "relevanceScore", "reasoning", "voiceResponse", "action"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No text response generated from Gemini API.");
    }

    const result = JSON.parse(response.text.trim());
    return res.json({
      ...result,
      engine: "Gemini Neural-Net Audit"
    });

  } catch (error: any) {
    console.error("Gemini context analysis failed:", error);
    // Fallback to local evaluation on error
    const evaluation = simulateMarcusAnalysis(currentGoal, activeContext);
    return res.json({
      ...evaluation,
      engine: `Simulated Fallback (Gemini Error: ${error.message || "Unknown error"})`
    });
  }
});

// 2. API: Generate Futuristic Motivational Quote
app.post("/api/motivational-prompt", async (req, res) => {
  const { currentGoal, interventionCount, score } = req.body;

  const client = getGeminiClient();

  if (!client) {
    return res.json({
      quote: "Success is the steady configuration of focus particles. Keep aligning.",
      voicePrompt: "Focus alignment score is currently stable. Maintain the course."
    });
  }

  try {
    const prompt = `Compose a short, futuristic, motivational productivity booster quote based on:
Goal: "${currentGoal || "Stay focused"}"
Current daily focus score: ${score || 100}%
Total distraction interventions today: ${interventionCount || 0}

Keep it highly aesthetic, resembling a high-performance cybernetic companion. Express it in two fields:
1. quote (for display on screen, beautiful, deep)
2. voicePrompt (short prompt to read aloud, under 12 words)`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quote: { type: Type.STRING },
            voicePrompt: { type: Type.STRING }
          },
          required: ["quote", "voicePrompt"]
        }
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text.trim());
      return res.json(result);
    }
    throw new Error("Invalid response content");
  } catch (err) {
    return res.json({
      quote: "Attention is currency. Do not over-spend on low-priority nodes.",
      voicePrompt: "Core system optimal. Maintain the current grid."
    });
  }
});

// Helper Heuristic Analyzer for Offline/Simulated Testing
function simulateMarcusAnalysis(goal: string, context: any) {
  const goalLower = goal.toLowerCase();
  const titleLower = context.title.toLowerCase();
  const nameLower = context.name.toLowerCase();
  const urlLower = (context.url || "").toLowerCase();

  let isDistracting = false;
  let relevanceScore = 100;
  let reasoning = "";
  let voiceResponse = "";
  let action: "WARN" | "NONE" = "NONE";

  // Quick list of standard distractions
  const socialMedia = ["facebook", "twitter", "x.com", "instagram", "reddit", "tiktok", "netflix", "twitch"];
  const generalEntertainment = ["youtube", "vimeo", "spotify", "music", "game", "gaming", "steam", "shopp", "amazon", "ebay"];

  // Heuristic assessment
  const combinedContext = `${titleLower} ${nameLower} ${urlLower}`;

  // Analyze apps like VS Code, Notion, Acrobat Reader as generally productive unless goal matches them specifically
  const productiveKeywords = ["code", "typescript", "figma", "notion", "pdf", "acrobat", "word", "excel", "sheets", "terminal", "bash", "github", "stack overflow", "google docs"];

  let isProductiveToolState = productiveKeywords.some(keyword => combinedContext.includes(keyword));

  // YouTube / Reddit exception: could be work related
  let potentialDistraction = false;
  let matchesSocial = socialMedia.some(item => combinedContext.includes(item));
  let matchesEntertainment = generalEntertainment.some(item => combinedContext.includes(item));

  if (matchesSocial || matchesEntertainment) {
    potentialDistraction = true;
  }

  if (potentialDistraction) {
    // Check if the user's goal keywords are in the tab title
    const goalWords = goalLower.split(/\s+/).filter(w => w.length > 3);
    const hasGoalConnection = goalWords.some(word => titleLower.includes(word));

    if (hasGoalConnection) {
      relevanceScore = 65;
      isDistracting = false;
      reasoning = `User is on an entertainment/social node (${context.name}), but the subject content containing "${goalWords[0] || ""}" shows goal-alignment.`;
      voiceResponse = `Goal correlation detected in entertainment environment. Proceeding with caution.`;
      action = "NONE";
    } else {
      relevanceScore = Math.floor(Math.random() * 20) + 5; // 5-25%
      isDistracting = true;
      reasoning = `High risk node detected. You are viewing content completely unrelated to: "${goal}".`;
      voiceResponse = `Attention hijack detected on ${context.name}. Let us return to "${goal.slice(0, 15)}".`;
      action = "WARN";
    }
  } else if (isProductiveToolState) {
    relevanceScore = Math.floor(Math.random() * 20) + 80; // 80-100%
    isDistracting = false;
    reasoning = `Optimal tool-congruence. Standard productivity application "${context.name}" aligns with professional workflow environment.`;
    voiceResponse = `Optimal task-alignment verified. Core processes stable.`;
    action = "NONE";
  } else {
    // Neutral matching
    relevanceScore = 50;
    isDistracting = false;
    reasoning = `Ambiguous context alignment. Proceeding to audit state.`;
    voiceResponse = `Evaluating alignment. Core tracking active.`;
    action = "NONE";
  }

  return {
    isDistracting,
    relevanceScore,
    reasoning,
    voiceResponse,
    action
  };
}

// Ensure Dev Server compatibility & Static Hosting in Production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server linked to Express successfully.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production files from dist directory.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MARCUS Core Server online, routing to http://0.0.0.0:${PORT}`);
  });
}

setupServer();
