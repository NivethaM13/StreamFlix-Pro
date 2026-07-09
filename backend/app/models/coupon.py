from sqlalchemy import Column, Integer, String, Float, Boolean, Date
from app.config.database import Base


class Coupon(Base):
    __tablename__ = "coupons"

    id = Column(Integer, primary_key=True, index=True)

    code = Column(String(50), unique=True, nullable=False)

    description = Column(String(255))

    discount_percentage = Column(Float, nullable=False)

    expiry_date = Column(Date, nullable=False)

    usage_limit = Column(Integer, default=1)

    used_count = Column(Integer, default=0)

    is_active = Column(Boolean, default=True)