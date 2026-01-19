from fastapi import APIRouter
from models import MoodInput, ChatInput
from ai_engine.sentiment import analyze_sentiment
from ai_engine.risk_model import calculate_risk
from ai_engine.chatbot import chatbot_response

router = APIRouter(prefix="/student", tags=["Student"])

latest_risk = {"risk": "LOW"}

@router.post("/mood")
def mood_check(data: MoodInput):
    sentiment, score = analyze_sentiment(data.text)
    risk = calculate_risk(data.attendance, data.marks, score)

    global latest_risk
    latest_risk = {"risk": risk}

    return {
        "sentiment": sentiment,
        "risk": risk
    }

@router.post("/chat")
def chat(data: ChatInput):
    reply = chatbot_response(data.message)
    return {"reply": reply}
