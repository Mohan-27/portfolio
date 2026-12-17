from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.education import Education
from middleware.auth import get_current_admin

router = APIRouter(
    prefix="/api/education",
    tags=["Education"]
)


# =========================
# PUBLIC EDUCATION
# =========================

@router.get("/")
def get_education(db: Session = Depends(get_db)):
    return (
        db.query(Education)
        .filter(Education.is_published == True)
        .order_by(
            Education.display_order.asc(),
            Education.id.asc()
        )
        .all()
    )


# =========================
# ADMIN GET ALL
# =========================

@router.get("/admin")
def get_all_education(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    return (
        db.query(Education)
        .order_by(
            Education.display_order.asc(),
            Education.id.asc()
        )
        .all()
    )


# =========================
# CREATE EDUCATION
# =========================

@router.post("/")
def create_education(
    education_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    if not education_data.get("institution"):
        raise HTTPException(
            status_code=400,
            detail="Institution is required"
        )

    if not education_data.get("degree"):
        raise HTTPException(
            status_code=400,
            detail="Degree is required"
        )

    education = Education(
        institution=education_data["institution"],
        degree=education_data["degree"],
        field_of_study=education_data.get("field_of_study"),
        start_year=education_data.get("start_year"),
        end_year=education_data.get("end_year"),
        description=education_data.get("description"),
        display_order=education_data.get("display_order", 0),
        is_published=education_data.get("is_published", True),
    )

    db.add(education)
    db.commit()
    db.refresh(education)

    return education


# =========================
# UPDATE EDUCATION
# =========================

@router.put("/{education_id}")
def update_education(
    education_id: int,
    education_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    education = (
        db.query(Education)
        .filter(Education.id == education_id)
        .first()
    )

    if not education:
        raise HTTPException(
            status_code=404,
            detail="Education record not found"
        )

    allowed_fields = [
        "institution",
        "degree",
        "field_of_study",
        "start_year",
        "end_year",
        "description",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in education_data:
            setattr(
                education,
                field,
                education_data[field]
            )

    db.commit()
    db.refresh(education)

    return education


# =========================
# DELETE EDUCATION
# =========================

@router.delete("/{education_id}")
def delete_education(
    education_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    education = (
        db.query(Education)
        .filter(Education.id == education_id)
        .first()
    )

    if not education:
        raise HTTPException(
            status_code=404,
            detail="Education record not found"
        )

    db.delete(education)
    db.commit()

    return {
        "message": "Education deleted successfully"
    }