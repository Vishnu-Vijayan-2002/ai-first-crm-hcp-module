const API_URL = "http://127.0.0.1:8000";

export async function mockAgentExtract(utterance, priorState = {}) {
  try {
    const response = await fetch(`${API_URL}/ai/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: utterance,
      }),
    });

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();

    return {
      hcpName:
        data.hcpName ??
        priorState.hcpName ??
        "",

      interactionType:
        data.interactionType ??
        priorState.interactionType ??
        "Meeting",

      channel:
        data.channel ??
        priorState.channel ??
        "Field Visit",

      date:
        data.date ??
        priorState.date ??
        new Date().toISOString().slice(0, 10),

      time:
        data.time ??
        priorState.time ??
        "",

      attendees:
        data.attendees ??
        priorState.attendees ??
        "",

      topicsDiscussed:
        data.topicsDiscussed ??
        data.summary ??
        priorState.topicsDiscussed ??
        "",

      productsDiscussed:
        data.productsDiscussed ??
        priorState.productsDiscussed ??
        [],

      sentiment:
        data.sentiment ??
        priorState.sentiment ??
        "",

      samplesDistributed:
        data.samplesDistributed ??
        priorState.samplesDistributed ??
        0,

      outcomes:
        data.outcomes ??
        priorState.outcomes ??
        "",

      followUpAction:
        data.followUpAction ??
        priorState.followUpAction ??
        "",

      followUpDate:
        data.followUpDate ??
        priorState.followUpDate ??
        "",

      notes:
        data.notes ??
        data.summary ??
        priorState.notes ??
        "",
    };
  } catch (err) {
    console.error(err);

    return priorState;
  }
}