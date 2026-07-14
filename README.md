# AI-First CRM HCP Module

## Overview
This project implements the "Log Interaction Screen" for an AI-first Customer Relationship Management (CRM) system tailored for Healthcare Professionals (HCP). It empowers pharmaceutical field representatives to log interactions via a traditional structured form or a conversational chat interface using an AI agent.

The frontend is built with React and Redux, and the backend leverages Python with FastAPI. The core AI capabilities are powered by a LangGraph conversational agent and the Groq LLM API. Data persistence is managed via MySQL.

## Tech Stack
- **Frontend:** React, Redux (State Management), Vite, CSS (Google Inter font)
- **Backend:** Python, FastAPI, SQLAlchemy
- **AI Agent Framework:** LangGraph
- **Large Language Model (LLM):** The project is designed to use the Groq API for AI-powered conversational capabilities. As specified in the project requirements, the primary model is `gemma2-9b-it`, with `llama-3.3-70b-versatile` suggested as an alternative for enhanced contextual understanding. Since `gemma2-9b-it` has been retired by Groq, the implementation uses `llama-3.3-70b-versatile` (a currently supported Groq model) while preserving the exact same application architecture.
- **Database:** MySQL

## LangGraph AI Agent & Tools

### Role of the LangGraph Agent
The LangGraph agent acts as an intelligent assistant for the sales representative. It maintains the context of the conversation and intelligently decides which tool to use based on the rep's input. The agent reduces administrative burden by parsing natural language to automatically fill out forms, looking up necessary data, and allowing natural, conversational corrections.

### Defined Tools
The agent is equipped with five specific tools for sales-related activities:

1. **Log Interaction (`log_interaction`)**: Captures interaction data by extracting entities and summaries from the rep's message. It populates fields like the HCP's name, topics discussed, products mentioned, sentiment, samples distributed, and follow-up actions.
2. **Edit Interaction (`edit_interaction`)**: Allows precise modification of previously logged data in the draft state. If a rep realizes they made a mistake (e.g., "Actually, I left 5 samples, not 2"), this tool updates that specific field without overwriting the rest of the form.
3. **Get HCP Info (`get_hcp_info`)**: Looks up detailed information about a Healthcare Professional, such as their specialty, hospital affiliation, and city, ensuring the rep is well-prepared.
4. **Get Product Info (`get_product_info`)**: Retrieves mock pharmaceutical product information, such as indications or standard dosages, to quickly answer rep queries during or immediately after a visit.
5. **Search Past Interactions (`search_past_interactions`)**: Searches historical interaction data to give the rep context on previous meetings, past sentiments, and prior samples distributed to a specific HCP.

## How to Run

### Prerequisites
- Node.js and npm installed
- Python 3.10+ installed
- MySQL server running locally
- Groq API Key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables in `backend/.env`:
   ```env
   DATABASE_URL=mysql+pymysql://root:password@localhost:3306/ai_first_crm
   GROQ_API_KEY=your_groq_api_key_here
   ```
   *(Ensure you create a MySQL database named `ai_first_crm`)*
5. Start the backend server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

You can now navigate to `http://localhost:5173` to use the application.
