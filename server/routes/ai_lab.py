from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.ai_lab import AILab
from middleware.auth import get_current_admin


router = APIRouter(
    prefix="/api/ai-lab",
    tags=["AI Lab"]
)


# =========================
# PUBLIC — GET PUBLISHED AI LAB ITEMS
# =========================

@router.get("/")
def get_ai_lab(db: Session = Depends(get_db)):
    return (
        db.query(AILab)
        .filter(AILab.is_published == True)
        .order_by(
            AILab.display_order.asc(),
            AILab.id.asc()
        )
        .all()
    )


# =========================
# ADMIN — GET ALL AI LAB ITEMS
# =========================

@router.get("/admin")
def get_all_ai_lab(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    return (
        db.query(AILab)
        .order_by(
            AILab.display_order.asc(),
            AILab.id.asc()
        )
        .all()
    )


# =========================
# ADMIN — CREATE AI LAB ITEM
# =========================

@router.post("/")
def create_ai_lab(
    ai_lab_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    if not ai_lab_data.get("title"):
        raise HTTPException(
            status_code=400,
            detail="AI Lab title is required"
        )

    ai_lab = AILab(
        title=ai_lab_data["title"],
        category=ai_lab_data.get("category"),
        description=ai_lab_data.get("description"),
        technologies=ai_lab_data.get("technologies"),
        image_url=ai_lab_data.get("image_url"),
        github_url=ai_lab_data.get("github_url"),
        demo_url=ai_lab_data.get("demo_url"),
        display_order=ai_lab_data.get("display_order", 0),
        is_published=ai_lab_data.get("is_published", True),
    )

    db.add(ai_lab)
    db.commit()
    db.refresh(ai_lab)

    return ai_lab


# =========================
# ADMIN — UPDATE AI LAB ITEM
# =========================

@router.put("/{ai_lab_id}")
def update_ai_lab(
    ai_lab_id: int,
    ai_lab_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    ai_lab = (
        db.query(AILab)
        .filter(AILab.id == ai_lab_id)
        .first()
    )

    if not ai_lab:
        raise HTTPException(
            status_code=404,
            detail="AI Lab item not found"
        )

    allowed_fields = [
        "title",
        "category",
        "description",
        "technologies",
        "image_url",
        "github_url",
        "demo_url",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in ai_lab_data:
            setattr(
                ai_lab,
                field,
                ai_lab_data[field]
            )

    db.commit()
    db.refresh(ai_lab)

    return ai_lab


# =========================
# ADMIN — DELETE AI LAB ITEM
# =========================

@router.delete("/{ai_lab_id}")
def delete_ai_lab(
    ai_lab_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    ai_lab = (
        db.query(AILab)
        .filter(AILab.id == ai_lab_id)
        .first()
    )

    if not ai_lab:
        raise HTTPException(
            status_code=404,
            detail="AI Lab item not found"
        )

    db.delete(ai_lab)
    db.commit()

    return {
        "message": "AI Lab item deleted successfully"
    }