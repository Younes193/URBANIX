
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="URBANIX API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def accueil():
    return {
        "message": "Bienvenue sur URBANIX API",
        "status": "online"
    }

@app.get("/api/dashboard")
def dashboard():
    return {
        "temperature": 24,
        "energy": 78,
        "water": 65,
        "air_quality": "Bonne"
    }

