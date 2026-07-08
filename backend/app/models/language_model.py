from sqlalchemy import Column, Integer, String, Boolean
from app.config.database import Base


class Language(Base):
    __tablename__ = "languages"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    language_name = Column(
        String(100),
        nullable=False,
        unique=True,
    )

    language_code = Column(
        String(10),
        nullable=False,
        unique=True,
    )

    is_active = Column(
        Boolean,
        default=True,
    )