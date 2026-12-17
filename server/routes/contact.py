from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.contact import Contact
from middleware.auth import get_current_admin


router = APIRouter(
    prefix="/api/contact",
    tags=["Contact"]
)


# =========================
# PUBLIC — GET CONTACT
# =========================

@router.get("/")
def get_contact(db: Session = Depends(get_db)):
    contact = db.query(Contact).first()

    if not contact:
        return None

    return contact


# =========================
# ADMIN — GET CONTACT
# =========================

@router.get("/admin")
def get_admin_contact(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    contact = db.query(Contact).first()

    if not contact:
        return None

    return contact


# =========================
# ADMIN — CREATE CONTACT
# =========================

@router.post("/")
def create_contact(
    contact_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    existing_contact = db.query(Contact).first()

    if existing_contact:
        raise HTTPException(
            status_code=400,
            detail="Contact information already exists. Use update instead."
        )

    contact = Contact(
        heading=contact_data.get("heading"),
        description=contact_data.get("description"),
        email=contact_data.get("email"),
        phone=contact_data.get("phone"),
        location=contact_data.get("location"),
        github_url=contact_data.get("github_url"),
        linkedin_url=contact_data.get("linkedin_url"),
        instagram_url=contact_data.get("instagram_url"),
    )

    db.add(contact)
    db.commit()
    db.refresh(contact)

    return contact


# =========================
# ADMIN — UPDATE CONTACT
# =========================

@router.put("/{contact_id}")
def update_contact(
    contact_id: int,
    contact_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id)
        .first()
    )

    if not contact:
        raise HTTPException(
            status_code=404,
            detail="Contact information not found"
        )

    allowed_fields = [
        "heading",
        "description",
        "email",
        "phone",
        "location",
        "github_url",
        "linkedin_url",
        "instagram_url",
    ]

    for field in allowed_fields:
        if field in contact_data:
            setattr(
                contact,
                field,
                contact_data[field]
            )

    db.commit()
    db.refresh(contact)

    return contact