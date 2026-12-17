from sqlalchemy import Column, Integer, String, Text, Boolean
from database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(150), nullable=False)

    category = Column(String(100), nullable=False)

    description = Column(Text, nullable=True)

    technologies = Column(Text, nullable=True)

    status = Column(String(50), default="In Development")

    github_url = Column(String(500), nullable=True)

    demo_url = Column(String(500), nullable=True)

    image_url = Column(String(500), nullable=True)

    featured = Column(Boolean, default=False)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)