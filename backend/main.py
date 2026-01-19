from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, student, counselor

app = FastAPI(title="EduPulse AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(student.router)
app.include_router(counselor.router)

@app.get("/")
def home():
    return {"message": "EduPulse AI Backend Running"}
