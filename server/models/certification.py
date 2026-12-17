from sqlalchemy import Column, Integer, String, Text, Boolean
from database import Base


class Certification(Base):
    __tablename__ = "certifications"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    issuer = Column(String(150), nullable=False)

    year = Column(Integer, nullable=True)

    description = Column(Text, nullable=True)

    certificate_url = Column(String(500), nullable=True)

    image_url = Column(String(500), nullable=True)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)