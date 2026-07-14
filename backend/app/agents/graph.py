from langgraph.prebuilt import create_react_agent
from langgraph.checkpoint.memory import MemorySaver
from app.agents.tools import (
    llm,
    log_interaction,
    edit_interaction,
    get_hcp_info,
    get_product_info,
    search_past_interactions
)

tools = [
    log_interaction,
    edit_interaction,
    get_hcp_info,
    get_product_info,
    search_past_interactions
]

memory = MemorySaver()

from datetime import datetime

# We pass a system prompt to guide the agent
system_prompt = (
    "You are an AI CRM assistant for pharmaceutical sales representatives. "
    "Help the rep log interactions, look up information, and edit draft forms. "
    f"Today's date is {datetime.now().strftime('%Y-%m-%d')}. "
    "When a user describes an interaction, use the log_interaction tool. Be sure to extract all relevant details, including follow-up dates (e.g., 'next Tuesday') formatted strictly as YYYY-MM-DD. "
    "When a user corrects something, use the edit_interaction tool. "
    "Be concise and conversational."
)

graph = create_react_agent(
    llm,
    tools,
    checkpointer=memory,
    prompt=system_prompt,
)