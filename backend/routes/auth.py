from fastapi import APIRouter
from models import User

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register")
def register(user: User):
    return {"message": "User registered", "email": user.email}

@router.post("/login")
def login(user: User):
    return {"message": "Login successful", "email": user.email}
