# HCP Module — Log Interaction Screen (Frontend)

A React + Redux Toolkit implementation of the "Log Interaction" screen for an
AI-first CRM's Healthcare Professional (HCP) module. It lets a field rep log
a call/visit either through a **structured form** or a **conversational chat
interface** backed by a LangGraph agent — both feed the same underlying
interaction record in real time.

This deliverable covers the **frontend only** (per current scope). The chat
mode currently calls a local mock (`src/data/mockLlmExtract.js`) that stands
in for the real backend endpoint, so the UI can be reviewed and demoed before
the FastAPI + LangGraph + Groq service is wired in.

## Why it's built this way

- **Two input modes, one source of truth.** Both the form and the chat panel
  dispatch into the same `interaction` Redux slice, so switching modes
  mid-log never loses data.
- **Capture Ledger.** The right-hand panel is a live, always-up-to-date
  summary of the interaction record. Each field is tagged **Form entry** or
  **AI extracted** depending on which input mode last set it — this is the
  visual proof that the AI agent and the manual form are truly interchangeable
  inputs into one record, not two separate flows.
- **Google Inter throughout**, per the task's typography requirement, with
  weight (400/500/650/700) doing the work of hierarchy instead of a second
  typeface.

## Project structure

```
src/
  main.jsx                 # entry point, wraps App in the Redux Provider
  App.jsx                  # layout: header, HCP bar, mode toggle, split view
  theme.css                # design tokens (color, radius, shadow)
  index.css                # component styles
  store/
    store.js               # configureStore()
    interactionSlice.js     # the interaction record (shared by both modes)
    chatSlice.js            # chat message log + async thunk that calls the agent
    uiSlice.js              # active mode (structured | conversational)
  components/
    Header.jsx
    HcpContextBar.jsx        # selected HCP + last interaction date
    ModeToggle.jsx            # Structured Form / Conversational Log switch
    StructuredForm.jsx        # manual entry form
    ChatInterface.jsx         # chat UI, dispatches sendChatMessage thunk
    CaptureLedger.jsx          # live summary panel (the signature element)
  data/
    mockHcps.js               # sample HCP directory + dropdown option lists
    mockLlmExtract.js         # stand-in for the LangGraph/Groq backend call
```

## How the chat mode will connect to the real agent

`chatSlice.js` exports a `sendChatMessage` async thunk. Right now it calls
`mockAgentExtract()`. To wire in the real backend, replace that one call with:

```js
const res = await fetch('/api/agent/log-interaction', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ hcpId: priorState.hcpId, utterance, priorState })
});
const updates = await res.json();
```

where `/api/agent/log-interaction` is the FastAPI route that invokes the
LangGraph agent's `log_interaction` tool (Groq `gemma2-9b-it` for
summarization/entity extraction). No other component needs to change —
`applyAgentUpdates` and the Capture Ledger already consume whatever fields
come back.

## Running it

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

## Try it out

1. Pick an HCP from the dropdown in the top bar.
2. In **Structured Form** mode, fill in a few fields (products, sentiment,
   samples) and watch the Capture Ledger update live, tagged "Form entry."
3. Switch to **Conversational Log** and type something like:
   `Met Dr. Menon in person, discussed Cardivex, she seemed positive, left 4 samples, follow up next week.`
   The agent (mocked) will extract fields into the same ledger, tagged
   "AI extracted."
4. Click **Save Interaction** to mark the record logged (status pill turns
   green).
