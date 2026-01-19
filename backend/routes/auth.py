from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/auth", tags=["Auth"])

# Dummy users (replace with DB later)
USERS = {
    "student1": {"password": "1234", "role": "student"},
    "counselor1": {"password": "1234", "role": "counselor"}
}

class LoginRequest(BaseModel):
    username: str
    password: str

@router.post("/login")
def login(data: LoginRequest):
    user = USERS.get(data.username)

    if not user or user["password"] != data.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {
        "message": "Login successful",
        "username": data.username,
        "role": user["role"]
    }
