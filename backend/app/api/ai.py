from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, Dict, Any
from langchain_core.messages import HumanMessage
from app.agents.graph import graph

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

class ChatRequest(BaseModel):
    message: str
    thread_id: str

class ChatResponse(BaseModel):
    agent_response: str
    updates: Dict[str, Any]

@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    config = {"configurable": {"thread_id": request.thread_id}}
    
    # Run the graph
    events = graph.invoke({"messages": [HumanMessage(content=request.message)]}, config)
    
    # The final state will have all messages
    messages = events["messages"]
    
    # The last message is usually the AI response
    last_ai_message = messages[-1].content if messages else ""
    
    updates = {}
    
    # Find the index of the last HumanMessage
    last_human_idx = -1
    for i in range(len(messages) - 1, -1, -1):
        if messages[i].type == "human":
            last_human_idx = i
            break
            
    # Process only the tool messages from the current turn (after the last human message)
    if last_human_idx != -1:
        for msg in messages[last_human_idx + 1:]:
            if msg.type == "tool" and msg.name in ["log_interaction", "edit_interaction"]:
                try:
                    import json
                    tool_result = json.loads(msg.content) if isinstance(msg.content, str) else msg.content
                    if isinstance(tool_result, dict) and "updates" in tool_result:
                        # Iterate forwards so the newest tool calls overwrite older ones within the same turn
                        updates.update(tool_result["updates"])
                except Exception:
                    pass
            
    return {
        "agent_response": last_ai_message,
        "updates": updates
    }