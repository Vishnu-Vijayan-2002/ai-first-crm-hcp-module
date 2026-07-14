from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os
import json

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0,
)


def summarize_interaction(text: str):

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Extract the information from the conversation.

Return ONLY valid JSON.

Do not explain anything.

JSON format:

{{
  "hcpName":"",
  "interactionType":"",
  "channel":"Field Visit",
  "date":"",
  "time":"",
  "attendees":"",
  "topicsDiscussed":"",
  "productsDiscussed":[],
  "sentiment":"",
  "samplesDistributed":0,
  "outcomes":"",
  "followUpAction":"",
  "followUpDate":"",
  "notes":""
}}

Conversation:

{text}
"""

    result = llm.invoke(prompt)

    content = result.content.strip()

    # Remove markdown if present
    content = content.replace("```json", "").replace("```", "").strip()

    try:
        return json.loads(content)

    except Exception:
        return {
            "hcpName": "",
            "interactionType": "Meeting",
            "channel": "Field Visit",
            "date": "",
            "time": "",
            "attendees": "",
            "topicsDiscussed": text,
            "productsDiscussed": [],
            "sentiment": "",
            "samplesDistributed": 0,
            "outcomes": "",
            "followUpAction": "",
            "followUpDate": "",
            "notes": text
        }