from fastapi import APIRouter
from routes.student import latest_risk

router = APIRouter(prefix="/counselor", tags=["Counselor"])

@router.get("/risk")
def get_latest_risk():
    return latest_risk
