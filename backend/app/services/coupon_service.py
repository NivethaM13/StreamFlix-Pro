from sqlalchemy.orm import Session

from app.models.coupon import Coupon
from app.schemas.coupon_schema import (
    CouponCreate,
    CouponUpdate,
)


def create_coupon(db: Session, coupon: CouponCreate):
    db_coupon = Coupon(**coupon.model_dump())
    db.add(db_coupon)
    db.commit()
    db.refresh(db_coupon)
    return db_coupon


def get_coupons(db: Session):
    return db.query(Coupon).all()


def get_coupon_by_id(db: Session, coupon_id: int):
    return db.query(Coupon).filter(
        Coupon.id == coupon_id
    ).first()


def update_coupon(
    db: Session,
    coupon_id: int,
    coupon: CouponUpdate,
):
    db_coupon = get_coupon_by_id(db, coupon_id)

    if not db_coupon:
        return None

    update_data = coupon.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(db_coupon, key, value)

    db.commit()
    db.refresh(db_coupon)

    return db_coupon


def delete_coupon(db: Session, coupon_id: int):
    db_coupon = get_coupon_by_id(db, coupon_id)

    if not db_coupon:
        return None

    db.delete(db_coupon)
    db.commit()

    return db_coupon