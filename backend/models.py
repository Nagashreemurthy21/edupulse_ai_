from pydantic import BaseModel
from typing import Optional


# ---------- AUTH ----------
class User(BaseModel):
    name: Optional[str] = None
    email: str
    password: str


# ---------- STUDENT INPUTS ----------
class MoodInput(BaseModel):
    mood: str
    stress_level: int


class ChatInput(BaseModel):
    message: str


# ---------- RISK ----------
class AcademicInput(BaseModel):
    attendance: float
    marks: float
