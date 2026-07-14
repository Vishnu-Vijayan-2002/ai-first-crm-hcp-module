from typing import TypedDict

from langgraph.graph import StateGraph, END

from app.agents.tools import summarize_interaction


class AgentState(TypedDict):
    user_input: str
    response: str


def summarize_node(state: AgentState):
    summary = summarize_interaction(state["user_input"])

    return {
        "response": summary
    }


builder = StateGraph(AgentState)

builder.add_node("summarize", summarize_node)

builder.set_entry_point("summarize")

builder.add_edge("summarize", END)

graph = builder.compile()