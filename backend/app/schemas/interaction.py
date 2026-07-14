from pydantic import BaseModel
from typing import Optional
from datetime import date, time


class InteractionBase(BaseModel):
    hcp_id: int
    interaction_type: str
    interaction_date: date
    interaction_time: time

    attendees: Optional[str] = None
    topics: Optional[str] = None
    materials: Optional[str] = None
    samples: Optional[str] = None
    sentiment: Optional[str] = None
    outcomes: Optional[str] = None
    follow_up: Optional[str] = None
    ai_summary: Optional[str] = None


class InteractionCreate(InteractionBase):
    pass


class InteractionResponse(InteractionBase):
    id: int

    class Config:
        from_attributes = True