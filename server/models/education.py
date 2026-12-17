from sqlalchemy import Column, Integer, String, Text, Boolean

from database import Base


class Education(Base):
    __tablename__ = "education"

    id = Column(Integer, primary_key=True, index=True)

    institution = Column(String(200), nullable=False)

    degree = Column(String(200), nullable=False)

    field_of_study = Column(String(200), nullable=True)

    start_year = Column(Integer, nullable=True)
    end_year = Column(Integer, nullable=True)

    description = Column(Text, nullable=True)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)