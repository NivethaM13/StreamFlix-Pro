from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.models.user import User
from app.utils.dependencies import get_current_user

from app.schemas.subscription_payment_schema import (
    SubscriptionPaymentCreate,
    SubscriptionPaymentResponse,
)

from app.services.subscription_payment_service import (
    create_subscription_payment,
    get_all_payments,
    get_payment_by_id,
    get_user_payments,
)

router = APIRouter(
    prefix="/subscription-payments",
    tags=["Subscription Payments"],
)


@router.post("/", response_model=SubscriptionPaymentResponse)
def subscribe_plan(
    payment: SubscriptionPaymentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    subscription = create_subscription_payment(
        current_user.id,
        payment,
        db,
    )

    if not subscription:
        raise HTTPException(
            status_code=404,
            detail="Subscription plan not found",
        )

    return subscription


@router.get("/my", response_model=list[SubscriptionPaymentResponse])
def my_payments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_user_payments(current_user.id, db)


@router.get("/", response_model=list[SubscriptionPaymentResponse])
def all_payments(
    db: Session = Depends(get_db),
):
    return get_all_payments(db)


@router.get("/{payment_id}", response_model=SubscriptionPaymentResponse)
def payment_details(
    payment_id: int,
    db: Session = Depends(get_db),
):
    payment = get_payment_by_id(payment_id, db)

    if not payment:
        raise HTTPException(
            status_code=404,
            detail="Payment not found",
        )

    return payment