from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
)
from datetime import datetime

from app.config.database import Base


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)

    category_name = Column(
        String(100),
        unique=True,
        nullable=False,
    )

    description = Column(
        String(500),
        nullable=True,
    )

    image = Column(
        String(255),
        nullable=True,
    )

    is_active = Column(
        Boolean,
        default=True,
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )