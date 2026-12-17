from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.home import Home
from middleware.auth import get_current_admin


router = APIRouter(
    prefix="/api/home",
    tags=["Home"]
)


# =========================
# PUBLIC - GET HOME DATA
# =========================

@router.get("/")
def get_home(db: Session = Depends(get_db)):
    home = db.query(Home).first()

    if not home:
        return {}

    return {
        "id": home.id,

        "availability_text": home.availability_text,

        "primary_button_text": home.primary_button_text,
        "primary_button_link": home.primary_button_link,

        "secondary_button_text": home.secondary_button_text,
        "secondary_button_link": home.secondary_button_link,

        "technologies": home.technologies,
        "hero_labels": home.hero_labels,

        "hero_badge": home.hero_badge,

        "page_title": home.page_title,
        "page_description": home.page_description,
    }


# =========================
# ADMIN - GET HOME DATA
# =========================

@router.get("/admin")
def get_home_admin(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    home = db.query(Home).first()

    if not home:
        return {}

    return {
        "id": home.id,

        "availability_text": home.availability_text,

        "primary_button_text": home.primary_button_text,
        "primary_button_link": home.primary_button_link,

        "secondary_button_text": home.secondary_button_text,
        "secondary_button_link": home.secondary_button_link,

        "technologies": home.technologies,
        "hero_labels": home.hero_labels,

        "hero_badge": home.hero_badge,

        "page_title": home.page_title,
        "page_description": home.page_description,
    }


# =========================
# ADMIN - CREATE / UPDATE
# =========================

@router.put("/")
def update_home(
    data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    home = db.query(Home).first()

    # Create first Home record if it doesn't exist
    if not home:
        home = Home()
        db.add(home)

    home.availability_text = data.get("availability_text")
    
    home.primary_button_text = data.get("primary_button_text")
    home.primary_button_link = data.get("primary_button_link")

    home.secondary_button_text = data.get("secondary_button_text")
    home.secondary_button_link = data.get("secondary_button_link")

    home.technologies = data.get("technologies")
    home.hero_labels = data.get("hero_labels")

    home.hero_badge = data.get("hero_badge")

    home.page_title = data.get("page_title")
    home.page_description = data.get("page_description")

    db.commit()
    db.refresh(home)

    return {
        "message": "Home settings updated successfully",
        "data": {
            "id": home.id,

            "availability_text": home.availability_text,

            "primary_button_text": home.primary_button_text,
            "primary_button_link": home.primary_button_link,

            "secondary_button_text": home.secondary_button_text,
            "secondary_button_link": home.secondary_button_link,

            "technologies": home.technologies,
            "hero_labels": home.hero_labels,

            "hero_badge": home.hero_badge,

            "page_title": home.page_title,
            "page_description": home.page_description,
        }
    }