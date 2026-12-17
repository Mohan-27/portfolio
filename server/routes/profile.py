from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.profile import Profile
from middleware.auth import get_current_admin

router = APIRouter(
    prefix="/api/profile",
    tags=["Profile"]
)


# =========================
# PUBLIC PROFILE
# =========================

@router.get("/")
def get_profile(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()

    if not profile:
        return None

    return profile


# =========================
# ADMIN GET PROFILE
# =========================

@router.get("/admin")
def get_admin_profile(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    profile = db.query(Profile).first()

    if not profile:
        return None

    return profile


# =========================
# CREATE PROFILE
# =========================

@router.post("/")
def create_profile(
    profile_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    existing_profile = db.query(Profile).first()

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Profile already exists. Use update instead."
        )

    if not profile_data.get("name"):
        raise HTTPException(
            status_code=400,
            detail="Name is required"
        )

    profile = Profile(
        name=profile_data.get("name"),
        title=profile_data.get("title"),
        about=profile_data.get("about"),
        profile_image_url=profile_data.get("profile_image_url"),
        resume_url=profile_data.get("resume_url"),
        email=profile_data.get("email"),
        phone=profile_data.get("phone"),
        location=profile_data.get("location"),
        github_url=profile_data.get("github_url"),
        linkedin_url=profile_data.get("linkedin_url"),
        instagram_url=profile_data.get("instagram_url"),
    )

    db.add(profile)
    db.commit()
    db.refresh(profile)

    return profile


# =========================
# UPDATE PROFILE
# =========================

@router.put("/{profile_id}")
def update_profile(
    profile_id: int,
    profile_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    profile = (
        db.query(Profile)
        .filter(Profile.id == profile_id)
        .first()
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    allowed_fields = [
        "name",
        "title",
        "about",
        "profile_image_url",
        "resume_url",
        "email",
        "phone",
        "location",
        "github_url",
        "linkedin_url",
        "instagram_url",
    ]

    for field in allowed_fields:
        if field in profile_data:
            setattr(
                profile,
                field,
                profile_data[field]
            )

    db.commit()
    db.refresh(profile)

    return profile