const API_URL = "http://127.0.0.1:8000";

const AI_EDITABLE_FIELDS = [
  "hcpName",
  "interactionType",
  "channel",
  "attendees",
  "topicsDiscussed",
  "productsDiscussed",
  "sentiment",
  "samplesDistributed",
  "outcomes",
  "followUpAction",
  "followUpDate",
  "notes",
];

export async function mockAgentExtract(utterance, threadId) {
  try {
    const response = await fetch(`${API_URL}/ai/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: utterance,
        thread_id: threadId || "default-thread",
      }),
    });

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();
    
    // data has { agent_response, updates }
    const rawUpdates = data.updates || {};
    const updates = {};

    for (const field of AI_EDITABLE_FIELDS) {
      let value = rawUpdates[field];
      if (value === undefined || value === null) continue;

      if (field === "productsDiscussed" && !Array.isArray(value)) {
        value = String(value)
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean);
      }

      if (field === "samplesDistributed" && typeof value !== "number") {
        const parsed = Number(value);
        if (Number.isNaN(parsed)) continue;
        value = parsed;
      }

      updates[field] = value;
    }

    return {
      agent_response: data.agent_response || "I have processed your request.",
      updates
    };
  } catch (err) {
    console.error(err);
    return {
      agent_response: "I encountered an error connecting to the server.",
      updates: {}
    };
  }
}