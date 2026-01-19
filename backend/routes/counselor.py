from fastapi import APIRouter
from routes.student import latest_risk

router = APIRouter(prefix="/counselor", tags=["Counselor"])

@router.get("/dashboard")
def dashboard():
    return {
        "total_students": 120,
        "high_risk": 5,
        "latest_alert": latest_risk
    }
