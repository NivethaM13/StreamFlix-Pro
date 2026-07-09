from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.coupon_schema import (
    CouponCreate,
    CouponUpdate,
    CouponResponse,
)

from app.services.coupon_service import (
    create_coupon,
    get_coupons,
    get_coupon_by_id,
    update_coupon,
    delete_coupon,
)

router = APIRouter(
    prefix="/coupons",
    tags=["Coupons"],
)


@router.post(
    "/",
    response_model=CouponResponse,
)
def create(
    coupon: CouponCreate,
    db: Session = Depends(get_db),
):
    return create_coupon(db, coupon)


@router.get(
    "/",
    response_model=list[CouponResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_coupons(db)


@router.get(
    "/{coupon_id}",
    response_model=CouponResponse,
)
def get_one(
    coupon_id: int,
    db: Session = Depends(get_db),
):
    coupon = get_coupon_by_id(db, coupon_id)

    if not coupon:
        raise HTTPException(
            status_code=404,
            detail="Coupon not found",
        )

    return coupon


@router.put(
    "/{coupon_id}",
    response_model=CouponResponse,
)
def update(
    coupon_id: int,
    coupon: CouponUpdate,
    db: Session = Depends(get_db),
):
    updated = update_coupon(
        db,
        coupon_id,
        coupon,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Coupon not found",
        )

    return updated


@router.delete("/{coupon_id}")
def delete(
    coupon_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_coupon(
        db,
        coupon_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Coupon not found",
        )

    return {
        "message": "Coupon deleted successfully"
    }