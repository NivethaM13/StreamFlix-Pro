from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.services.subscription_dashboard_service import (
    get_active_subscription,
    get_subscription_history,
)

from app.models.subscription_payment import SubscriptionPayment

router = APIRouter(
    prefix="/subscription-dashboard",
    tags=["Subscription Dashboard"],
)


@router.get("/active/{user_id}")
def active_subscription(
    user_id: int,
    db: Session = Depends(get_db),
):
    subscription = get_active_subscription(
        db,
        user_id,
    )

    if not subscription:
        raise HTTPException(
            status_code=404,
            detail="No active subscription found",
        )

    return subscription


@router.get("/history/{user_id}")
def subscription_history(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_subscription_history(
        db,
        user_id,
    )


@router.put("/cancel/{payment_id}")
def cancel_subscription(
    payment_id: int,
    db: Session = Depends(get_db),
):
    payment = (
        db.query(SubscriptionPayment)
        .filter(
            SubscriptionPayment.id == payment_id
        )
        .first()
    )

    if not payment:
        raise HTTPException(
            status_code=404,
            detail="Subscription not found",
        )

    payment.cancelled = True

    db.commit()

    return {
        "message": "Subscription cancelled successfully"
    }


@router.put("/auto-renew/{payment_id}")
def update_auto_renew(
    payment_id: int,
    auto_renew: bool,
    db: Session = Depends(get_db),
):
    payment = (
        db.query(SubscriptionPayment)
        .filter(
            SubscriptionPayment.id == payment_id
        )
        .first()
    )

    if not payment:
        raise HTTPException(
            status_code=404,
            detail="Subscription not found",
        )

    payment.auto_renew = auto_renew

    db.commit()

    return {
        "message": "Auto renewal updated successfully"
    }