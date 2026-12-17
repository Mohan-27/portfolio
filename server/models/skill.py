from sqlalchemy import Column, Integer, String, Boolean

from database import Base


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)
    category = Column(String(100), nullable=True)

    level = Column(String(50), nullable=True)

    icon = Column(String(200), nullable=True)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)