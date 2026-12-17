from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.project import Project
from middleware.auth import get_current_admin

router = APIRouter(
    prefix="/api/projects",
    tags=["Projects"]
)


# =========================
# PUBLIC - GET PROJECTS
# =========================

@router.get("/")
def get_projects(db: Session = Depends(get_db)):
    projects = (
        db.query(Project)
        .filter(Project.is_published == True)
        .order_by(Project.display_order.asc(), Project.id.asc())
        .all()
    )

    return projects


# =========================
# ADMIN - GET ALL PROJECTS
# =========================

@router.get("/admin")
def get_all_projects(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    projects = (
        db.query(Project)
        .order_by(Project.display_order.asc(), Project.id.asc())
        .all()
    )

    return projects


# =========================
# ADMIN - CREATE PROJECT
# =========================

@router.post("/")
def create_project(
    project_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    project = Project(
        title=project_data.get("title"),
        category=project_data.get("category"),
        description=project_data.get("description"),
        technologies=project_data.get("technologies"),
        status=project_data.get("status", "In Development"),
        github_url=project_data.get("github_url"),
        demo_url=project_data.get("demo_url"),
        image_url=project_data.get("image_url"),
        featured=project_data.get("featured", False),
        display_order=project_data.get("display_order", 0),
        is_published=project_data.get("is_published", True),
    )

    db.add(project)
    db.commit()
    db.refresh(project)

    return project


# =========================
# ADMIN - UPDATE PROJECT
# =========================

@router.put("/{project_id}")
def update_project(
    project_id: int,
    project_data: dict,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    project = (
        db.query(Project)
        .filter(Project.id == project_id)
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    allowed_fields = [
        "title",
        "category",
        "description",
        "technologies",
        "status",
        "github_url",
        "demo_url",
        "image_url",
        "featured",
        "display_order",
        "is_published",
    ]

    for field in allowed_fields:
        if field in project_data:
            setattr(project, field, project_data[field])

    db.commit()
    db.refresh(project)

    return project


# =========================
# ADMIN - DELETE PROJECT
# =========================

@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    project = (
        db.query(Project)
        .filter(Project.id == project_id)
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    db.delete(project)
    db.commit()

    return {
        "message": "Project deleted successfully"
    }