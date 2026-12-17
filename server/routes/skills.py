from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.skill import Skill
from middleware.auth import get_current_admin

router = APIRouter(
    prefix="/api/skills",
    tags=["Skills"]
)


# PUBLIC
@router.get("/")
def get_skills(db: Session = Depends(get_db)):
    return (
        db.query(Skill)
        .filter(Skill.is_published == True)
        .order_by(Skill.display_order.asc(), Skill.id.asc())
        .all()
    )


# ADMIN
@router.get("/admin")
def get_all_skills(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    return (
        db.query(Skill)
        .order_by(Skill.display_order.asc(), Skill.id.asc())
        .all()
    )


# CREATE
@router.post("/")
def create_skill(
    skill_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    if not skill_data.get("name"):
        raise HTTPException(
            status_code=400,
            detail="Skill name is required"
        )

    skill = Skill(
        name=skill_data["name"],
        category=skill_data.get("category"),
        level=skill_data.get("level"),
        icon=skill_data.get("icon"),
        display_order=skill_data.get("display_order", 0),
        is_published=skill_data.get("is_published", True),
    )

    db.add(skill)
    db.commit()
    db.refresh(skill)

    return skill


# UPDATE
@router.put("/{skill_id}")
def update_skill(
    skill_id: int,
    skill_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    skill = db.query(Skill).filter(Skill.id == skill_id).first()

    if not skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    allowed_fields = [
        "name",
        "category",
        "level",
        "icon",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in skill_data:
            setattr(skill, field, skill_data[field])

    db.commit()
    db.refresh(skill)

    return skill


# DELETE
@router.delete("/{skill_id}")
def delete_skill(
    skill_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    skill = db.query(Skill).filter(Skill.id == skill_id).first()

    if not skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    db.delete(skill)
    db.commit()

    return {
        "message": "Skill deleted successfully"
    }