from fastapi import APIRouter
from models import MoodInput, ChatInput

router = APIRouter(prefix="/student", tags=["Student"])

# 👇 ADD THIS
latest_risk = {
    "risk_level": "Low",
    "score": 0.25
}

@router.post("/mood")
def analyze_mood(data: MoodInput):
    return {"status": "received", "mood": data.mood}

@router.post("/chat")
def chat(data: ChatInput):
    return {"reply": "I am here to help you"}
