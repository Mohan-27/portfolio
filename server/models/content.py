from sqlalchemy import Column, Integer, String, Text, Boolean

from database import Base


class Content(Base):
    __tablename__ = "content"

    id = Column(Integer, primary_key=True, index=True)

    platform = Column(String(100), nullable=False)

    username = Column(String(150), nullable=True)

    description = Column(Text, nullable=True)

    profile_image_url = Column(String(500), nullable=True)

    profile_url = Column(String(500), nullable=True)

    display_order = Column(Integer, default=0)

    is_published = Column(Boolean, default=True)