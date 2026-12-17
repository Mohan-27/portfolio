from sqlalchemy import Column, Integer, Text
from database import Base


class Home(Base):
    __tablename__ = "home"

    id = Column(Integer, primary_key=True, index=True)

    availability_text = Column(Text, nullable=True)

    primary_button_text = Column(Text, nullable=True)
    primary_button_link = Column(Text, nullable=True)

    secondary_button_text = Column(Text, nullable=True)
    secondary_button_link = Column(Text, nullable=True)

    technologies = Column(Text, nullable=True)
    hero_labels = Column(Text, nullable=True)

    hero_badge = Column(Text, nullable=True)

    page_title = Column(Text, nullable=True)
    page_description = Column(Text, nullable=True)