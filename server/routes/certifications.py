from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.certification import Certification
from middleware.auth import get_current_admin

router = APIRouter(
    prefix="/api/certifications",
    tags=["Certifications"]
)


# PUBLIC
@router.get("/")
def get_certifications(db: Session = Depends(get_db)):
    return (
        db.query(Certification)
        .filter(Certification.is_published == True)
        .order_by(
            Certification.display_order.asc(),
            Certification.id.asc()
        )
        .all()
    )


# ADMIN
@router.get("/admin")
def get_all_certifications(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    return (
        db.query(Certification)
        .order_by(
            Certification.display_order.asc(),
            Certification.id.asc()
        )
        .all()
    )


# CREATE
@router.post("/")
def create_certification(
    certification_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    if not certification_data.get("title"):
        raise HTTPException(
            status_code=400,
            detail="Certificate title is required"
        )

    if not certification_data.get("issuer"):
        raise HTTPException(
            status_code=400,
            detail="Certificate issuer is required"
        )

    certification = Certification(
        title=certification_data["title"],
        issuer=certification_data["issuer"],
        year=certification_data.get("year"),
        description=certification_data.get("description"),
        certificate_url=certification_data.get("certificate_url"),
        image_url=certification_data.get("image_url"),
        display_order=certification_data.get("display_order", 0),
        is_published=certification_data.get("is_published", True),
    )

    db.add(certification)
    db.commit()
    db.refresh(certification)

    return certification


# UPDATE
@router.put("/{certification_id}")
def update_certification(
    certification_id: int,
    certification_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    certification = (
        db.query(Certification)
        .filter(Certification.id == certification_id)
        .first()
    )

    if not certification:
        raise HTTPException(
            status_code=404,
            detail="Certification not found"
        )

    allowed_fields = [
        "title",
        "issuer",
        "year",
        "description",
        "certificate_url",
        "image_url",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in certification_data:
            setattr(
                certification,
                field,
                certification_data[field]
            )

    db.commit()
    db.refresh(certification)

    return certification


# DELETE
@router.delete("/{certification_id}")
def delete_certification(
    certification_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    certification = (
        db.query(Certification)
        .filter(Certification.id == certification_id)
        .first()
    )

    if not certification:
        raise HTTPException(
            status_code=404,
            detail="Certification not found"
        )

    db.delete(certification)
    db.commit()

    return {
        "message": "Certification deleted successfully"
    }