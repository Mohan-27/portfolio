import os
import uuid
from pathlib import Path

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException

from middleware.auth import get_current_admin


router = APIRouter(
    prefix="/api/uploads",
    tags=["Uploads"]
)


BASE_UPLOAD_DIR = Path("uploads")

PROJECT_UPLOAD_DIR = BASE_UPLOAD_DIR / "projects"
CERTIFICATE_UPLOAD_DIR = BASE_UPLOAD_DIR / "certificates"

PROJECT_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
CERTIFICATE_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


ALLOWED_IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
}


@router.post("/project-image")
async def upload_project_image(
    file: UploadFile = File(...),
    admin=Depends(get_current_admin)
):
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG and WEBP images are allowed."
        )

    extension = ALLOWED_IMAGE_TYPES[file.content_type]

    filename = f"{uuid.uuid4()}{extension}"

    file_path = PROJECT_UPLOAD_DIR / filename

    contents = await file.read()

    # 5 MB limit
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Image size must be less than 5 MB."
        )

    with open(file_path, "wb") as buffer:
        buffer.write(contents)

    return {
        "message": "Project image uploaded successfully",
        "filename": filename,
        "image_url": f"/uploads/projects/{filename}"
    }


@router.post("/certificate-image")
async def upload_certificate_image(
    file: UploadFile = File(...),
    admin=Depends(get_current_admin)
):
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG and WEBP images are allowed."
        )

    extension = ALLOWED_IMAGE_TYPES[file.content_type]

    filename = f"{uuid.uuid4()}{extension}"

    file_path = CERTIFICATE_UPLOAD_DIR / filename

    contents = await file.read()

    # 5 MB limit
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Image size must be less than 5 MB."
        )

    with open(file_path, "wb") as buffer:
        buffer.write(contents)

    return {
        "message": "Certificate image uploaded successfully",
        "filename": filename,
        "image_url": f"/uploads/certificates/{filename}"
    }