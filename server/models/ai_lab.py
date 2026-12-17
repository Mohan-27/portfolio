from sqlalchemy import Column, Integer, String, Text, Boolean

from database import Base


class AILab(Base):
    __tablename__ = "ai_lab"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    category = Column(String(100), nullable=True)

    description = Column(Text, nullable=True)

    technologies = Column(Text, nullable=True)

    image_url = Column(String(500), nullable=True)

    github_url = Column(String(500), nullable=True)

    demo_url = Column(String(500), nullable=True)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)