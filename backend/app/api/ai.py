from fastapi import APIRouter
from pydantic import BaseModel

from app.agents.tools import summarize_interaction

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
def chat(request: ChatRequest):

    data = summarize_interaction(request.message)

    return data