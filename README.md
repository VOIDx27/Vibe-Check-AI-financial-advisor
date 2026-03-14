# The Behavioral Architect

An AI-powered startup prototype that detects and corrects cognitive biases in financial decision-making. 

## Requirements fulfillment

### 1. Novel Business Concept
This application solves the problem of irrational financial decisions driven by cognitive biases (e.g., FOMO, Loss Aversion, Herd Mentality). Instead of traditional robo-advisors that just rebalance portfolios or simple stock screeners, "The Behavioral Architect" acts as an emotional safety net and rational partner before a trade is executed. It differs from existing solutions by applying behavioral economics directly at the point of decision, explaining *why* an investor might be making a mistake, not just *what* the mistake is.

### 2. Working LLM-Powered Demo
The application consists of a modern frontend (HTML/CSS/Vanilla JS) and a Node.js/Express backend that interfaces with the Google Gemini LLM API. It accepts real-world descriptions of an upcoming trade, processes them to extract biases, and displays a structured, personalized rational response to counter those biases.

### 3. Commercial Viability
- **Target Customers:** 
  - Retail investors and Day Traders seeking objective sanity checks.
  - Wealth management firms looking to provide better value.
- **Revenue Model:** 
  - Freemium B2C model (basic bias detection free, advanced portfolio-level psychological tracking for $9.99/mo).
  - B2B API Licensing for retail brokerages.
- **Go-to-market strategy:** 
  - Direct-to-consumer launch via financial influencer partnerships and active trading communities.
  - PR focus on "protecting retail investors from themselves."
- **Business Potential:** 
  - Massive. Emotional trading costs retail investors billions annually. Regulators highly favor tools protecting consumers, creating a competitive moat for brokerages that integrate it.

### 4. Technical Implementation
A clean, runnable full-stack implementation.

---

## How to Run

### Prerequisites
- Node.js installed
- Google Gemini API Key

### Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file in the `backend` folder and add your valid Gemini API Key:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   ```
4. Start the server: `npm start`
   Server will run on `http://localhost:3000`.

### Frontend Setup
1. The frontend requires no build steps. 
2. Simply open `frontend/index.html` in any modern web browser or use a simple HTTP server (e.g. VSCode Live Server).
