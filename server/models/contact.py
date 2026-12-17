from sqlalchemy import Column, Integer, String, Text

from database import Base


class Contact(Base):
    __tablename__ = "contact"

    id = Column(Integer, primary_key=True, index=True)

    heading = Column(String(200), nullable=True)

    description = Column(Text, nullable=True)

    email = Column(String(255), nullable=True)

    phone = Column(String(50), nullable=True)

    location = Column(String(200), nullable=True)

    github_url = Column(String(500), nullable=True)

    linkedin_url = Column(String(500), nullable=True)

    instagram_url = Column(String(500), nullable=True)