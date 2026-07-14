from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.interaction import router as interaction_router
from app.api.ai import router as ai_router

app = FastAPI(
    title="AI First CRM"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],   # Change to 3000 if using CRA
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interaction_router)
app.include_router(ai_router)


@app.get("/")
def root():
    return {"message": "AI First CRM Backend Running"}