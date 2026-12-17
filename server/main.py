from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from routes.profile import router as profile_router

from database import engine, Base
from models import Home
from models import (
    User,
    Project,
    Certification,
    Profile,
    Skill,
    Education,
    Content,
    AILab,
    Contact,
    Home,
)

from routes.auth import router as auth_router
from routes.projects import router as projects_router
from routes.uploads import router as uploads_router

from routes.skills import router as skills_router
from routes.certifications import router as certifications_router
from routes.education import router as education_router
from routes.ai_lab import router as ai_lab_router
from routes.content import router as content_router
from routes.contact import router as contact_router
from routes.home import router as home_router

app = FastAPI(
    title="Mohan Portfolio API",
    description="Backend API for my personal portfolio",
    version="1.0.0"
)


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# DATABASE
# =========================

Base.metadata.create_all(bind=engine)


# =========================
# STATIC FILES
# =========================

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)


# =========================
# ROUTES
# =========================

app.include_router(auth_router)
app.include_router(projects_router)
app.include_router(uploads_router)
app.include_router(skills_router)
app.include_router(certifications_router)
app.include_router(profile_router)
app.include_router(education_router)
app.include_router(ai_lab_router)
app.include_router(content_router)
app.include_router(contact_router)
app.include_router(home_router)

@app.get("/")
def root():
    return {
        "message": "Portfolio Backend is Running 🚀",
        "status": "success"
    }