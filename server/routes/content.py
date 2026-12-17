from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.content import Content
from middleware.auth import get_current_admin


router = APIRouter(
    prefix="/api/content",
    tags=["Content"]
)


# =========================
# PUBLIC — GET PUBLISHED CONTENT
# =========================

@router.get("/")
def get_content(db: Session = Depends(get_db)):
    return (
        db.query(Content)
        .filter(Content.is_published == True)
        .order_by(
            Content.display_order.asc(),
            Content.id.asc()
        )
        .all()
    )


# =========================
# ADMIN — GET ALL CONTENT
# =========================

@router.get("/admin")
def get_all_content(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    return (
        db.query(Content)
        .order_by(
            Content.display_order.asc(),
            Content.id.asc()
        )
        .all()
    )


# =========================
# ADMIN — CREATE CONTENT
# =========================

@router.post("/")
def create_content(
    content_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    if not content_data.get("platform"):
        raise HTTPException(
            status_code=400,
            detail="Platform is required"
        )

    content = Content(
        platform=content_data["platform"],
        username=content_data.get("username"),
        description=content_data.get("description"),
        profile_image_url=content_data.get("profile_image_url"),
        profile_url=content_data.get("profile_url"),
        display_order=content_data.get("display_order", 0),
        is_published=content_data.get("is_published", True),
    )

    db.add(content)
    db.commit()
    db.refresh(content)

    return content


# =========================
# ADMIN — UPDATE CONTENT
# =========================

@router.put("/{content_id}")
def update_content(
    content_id: int,
    content_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    content = (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )

    if not content:
        raise HTTPException(
            status_code=404,
            detail="Content item not found"
        )

    allowed_fields = [
        "platform",
        "username",
        "description",
        "profile_image_url",
        "profile_url",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in content_data:
            setattr(
                content,
                field,
                content_data[field]
            )

    db.commit()
    db.refresh(content)

    return content


# =========================
# ADMIN — DELETE CONTENT
# =========================

@router.delete("/{content_id}")
def delete_content(
    content_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    content = (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )

    if not content:
        raise HTTPException(
            status_code=404,
            detail="Content item not found"
        )

    db.delete(content)
    db.commit()

    return {
        "message": "Content deleted successfully"
    }