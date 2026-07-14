from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class Device(Base):
    __tablename__ = "devices"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)

    device_name = Column(String(100), nullable=False)

    device_type = Column(String(50), nullable=False)

    operating_system = Column(String(50))

    browser = Column(String(50))

    ip_address = Column(String(50))

    trusted = Column(Boolean, default=False)

    active = Column(Boolean, default=True)

    last_login = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )