from sqlalchemy import Column, Integer, String, Text

from database import Base


class Profile(Base):
    __tablename__ = "profile"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(150), nullable=False)
    title = Column(String(200), nullable=True)

    about = Column(Text, nullable=True)

    profile_image_url = Column(String(500), nullable=True)
    resume_url = Column(String(500), nullable=True)

    email = Column(String(255), nullable=True)
    phone = Column(String(50), nullable=True)
    location = Column(String(200), nullable=True)

    github_url = Column(String(500), nullable=True)
    linkedin_url = Column(String(500), nullable=True)
    instagram_url = Column(String(500), nullable=True)