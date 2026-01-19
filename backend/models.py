from pydantic import BaseModel

class MoodInput(BaseModel):
    text: str
    attendance: int
    marks: int

class ChatInput(BaseModel):
    message: str
