const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Init Gemini API
// Note: If the user doesn't have an API key right away, we will mock the response for demo purposes
// But the system will try to use the real API if a key is present.
const apiKey = process.env.GEMINI_API_KEY;
let genAI;
if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
} else {
    console.warn("WARNING: GEMINI_API_KEY is not set in .env file. Falling back to mocked responses for the prototype demo.");
}

const systemPrompt = `You are "The Behavioral Architect," an advanced AI designed to detect and correct cognitive biases in financial decision-making. 
Your primary goal is to act as a rational partner, protecting retail investors from emotional trading. 

When provided with a user's financial decision or thought process, analyze it for cognitive biases such as:
- FOMO (Fear Of Missing Out)
- Loss Aversion
- Confirmation Bias
- Sunk Cost Fallacy
- Herd Mentality
- Overconfidence
- Recency Bias

Respond in strict JSON format with exactly this structure:
{
  "detected_biases": [
    {
      "bias": "Name of Bias",
      "severity": "High/Medium/Low",
      "explanation": "Brief explanation of why this bias was detected based on their input"
    }
  ],
  "rational_analysis": "An objective, step-by-step breakdown of the situation.",
  "actionable_advice": "Clear, rational advice on what the user should consider before proceeding."
}`;

app.post('/api/analyze', async (req, res) => {
    try {
        const { decision } = req.body;
        
        if (!decision) {
            return res.status(400).json({ error: "No decision provided." });
        }

        // Real LLM pipeline
        if (genAI) {
            const model = genAI.getGenerativeModel({ 
                model: "gemini-1.5-flash",
                systemInstruction: systemPrompt 
            });
            const result = await model.generateContent(`User Decision: ${decision}\n\nAnalyze this decision and return the requested JSON structure.`);
            const responseText = result.response.text();
            
            // Clean markdown block around JSON if it exists
            const cleanedText = responseText.replace(/```json\n?|```/g, '').trim();
            const parsed = JSON.parse(cleanedText);
            return res.json(parsed);
        } else {
            // Mocked response for demo viability if API key isn't provided yet
            setTimeout(() => {
                res.json({
                    detected_biases: [
                        {
                            bias: "FOMO (Fear Of Missing Out)",
                            severity: "High",
                            explanation: "You mentioned buying simply because the price is going up and others are talking about it."
                        },
                        {
                            bias: "Herd Mentality",
                            severity: "Medium",
                            explanation: "Relying heavily on Reddit or social media consensus without underlying fundamental analysis."
                        }
                    ],
                    rational_analysis: "The asset has experienced a rapid 300% growth in a short timeframe, largely driven by social sentiment rather than underlying fundamentals. Entering a position after a parabolic run significantly increases your risk-to-reward ratio.",
                    actionable_advice: "Consider waiting for a pullback or consolidation period. If you must enter, allocate only a small, speculative percentage of your portfolio (e.g., 1-2%) rather than a large lump sum. Set strict stop-loss orders to protect your capital."
                });
            }, 1500); // Simulate network latency
        }
    } catch (error) {
        console.error("Error analyzing decision:", error);
        res.status(500).json({ error: "Failed to analyze the decision. " + error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Behavioral Architect Backend listening on port ${PORT}`);
});
