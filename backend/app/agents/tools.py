import os
import json
from datetime import datetime, timedelta
from langchain_groq import ChatGroq
from langchain_core.tools import tool
from dotenv import load_dotenv

load_dotenv()

# We can initialize LLM here if needed for specific internal logic, 
# but mostly tools just return data.


llm = ChatGroq(
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model="llama-3.3-70b-versatile",
    temperature=0,
)
@tool
def log_interaction(hcpName: str = None, interactionType: str = None, channel: str = None, 
                    attendees: str = None, topicsDiscussed: str = None, 
                    productsDiscussed: list[str] = None, sentiment: str = None, 
                    samplesDistributed: int = None, outcomes: str = None, 
                    followUpAction: str = None, followUpDate: str = None, notes: str = None):
    """
    Log a new interaction with an HCP. Use this tool when the user wants to record a meeting or call.
    It captures interaction data. Provide as many details as were mentioned.
    Ensure to extract any relative or specific dates (e.g., 'next Tuesday', 'tomorrow') into the followUpDate field in 'YYYY-MM-DD' format.
    Returns the updated interaction data.
    """
    # Defensive typing/casting
    if isinstance(productsDiscussed, str):
        productsDiscussed = [p.strip() for p in productsDiscussed.split(",") if p.strip()]

    if sentiment:
        s = sentiment.lower()
        if "positive" in s: sentiment = "Positive"
        elif "negative" in s: sentiment = "Negative"
        elif "neutral" in s: sentiment = "Neutral"

    return {
        "action": "log_interaction",
        "updates": {
            "hcpName": hcpName,
            "interactionType": interactionType,
            "channel": channel,
            "attendees": attendees,
            "topicsDiscussed": topicsDiscussed,
            "productsDiscussed": productsDiscussed,
            "sentiment": sentiment,
            "samplesDistributed": samplesDistributed,
            "outcomes": outcomes,
            "followUpAction": followUpAction,
            "followUpDate": followUpDate,
            "notes": notes
        }
    }


@tool
def edit_interaction(field_name: str, new_value: str):
    """
    Allows modification of logged data in the draft interaction.
    Use this when the user corrects a previous statement or wants to change a specific field.
    Valid field_names: hcpName, interactionType, channel, attendees, topicsDiscussed, productsDiscussed, sentiment, samplesDistributed, outcomes, followUpAction, followUpDate, notes.
    """
    if field_name == "sentiment" and isinstance(new_value, str):
        s = new_value.lower()
        if "positive" in s: new_value = "Positive"
        elif "negative" in s: new_value = "Negative"
        elif "neutral" in s: new_value = "Neutral"

    return {
        "action": "edit_interaction",
        "updates": {
            field_name: new_value
        }
    }


@tool
def get_hcp_info(hcp_name: str):
    """
    Retrieves information about a Healthcare Professional (HCP) such as specialty and hospital.
    Use this when the user asks for details about a doctor or HCP.
    """
    # Mock data for demonstration
    mock_hcps = {
        "dr. smith": {"specialty": "Cardiology", "hospital": "General Hospital", "city": "New York"},
        "dr. menon": {"specialty": "Neurology", "hospital": "City Med", "city": "Chicago"}
    }
    key = hcp_name.lower()
    for k, v in mock_hcps.items():
        if k in key or key in k:
            return f"Found HCP {hcp_name}: Specialty is {v['specialty']} at {v['hospital']}, {v['city']}."
    
    return f"No information found for HCP {hcp_name}."


@tool
def get_product_info(product_name: str):
    """
    Retrieves information about a pharmaceutical product, such as indications or guidelines.
    Use this when the user asks about a specific drug or product.
    """
    # Mock data
    mock_products = {
        "cardivex": "Cardivex is indicated for the treatment of hypertension. Standard dose is 10mg daily.",
        "heartcare": "HeartCare is a supplement for cardiovascular health. Not evaluated by FDA for treating disease."
    }
    key = product_name.lower()
    for k, v in mock_products.items():
        if k in key or key in k:
            return v
            
    return f"No product information available for {product_name}."


@tool
def search_past_interactions(hcp_name: str):
    """
    Retrieves a summary of past interactions with a specific HCP.
    Use this when the user wants to know about previous meetings or history with a doctor.
    """
    # Mock data
    mock_history = {
        "dr. smith": "Last interaction on 2023-10-01. Discussed Cardivex. Left 2 samples. Sentiment was Positive.",
        "dr. menon": "Last interaction on 2023-09-15. Discussed HeartCare. No samples left. Sentiment was Neutral."
    }
    key = hcp_name.lower()
    for k, v in mock_history.items():
        if k in key or key in k:
            return v
            
    return f"No past interactions found for {hcp_name}."
