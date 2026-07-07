from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.subscription_plan_schema import (
    SubscriptionPlanCreate,
    SubscriptionPlanUpdate,
    SubscriptionPlanResponse,
)

from app.services.subscription_plan_service import (
    create_subscription_plan,
    get_all_subscription_plans,
    get_subscription_plan_by_id,
    update_subscription_plan,
    delete_subscription_plan,
)

router = APIRouter(
    prefix="/subscription-plans",
    tags=["Subscription Plans"],
)


@router.post("/", response_model=SubscriptionPlanResponse)
def create_plan(
    plan: SubscriptionPlanCreate,
    db: Session = Depends(get_db),
):
    return create_subscription_plan(plan, db)


@router.get("/", response_model=list[SubscriptionPlanResponse])
def get_plans(
    db: Session = Depends(get_db),
):
    return get_all_subscription_plans(db)


@router.get("/{plan_id}", response_model=SubscriptionPlanResponse)
def get_plan(
    plan_id: int,
    db: Session = Depends(get_db),
):
    plan = get_subscription_plan_by_id(plan_id, db)

    if not plan:
        raise HTTPException(
            status_code=404,
            detail="Subscription plan not found",
        )

    return plan


@router.put("/{plan_id}", response_model=SubscriptionPlanResponse)
def update_plan(
    plan_id: int,
    plan: SubscriptionPlanUpdate,
    db: Session = Depends(get_db),
):
    updated = update_subscription_plan(
        plan_id,
        plan,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Subscription plan not found",
        )

    return updated


@router.delete("/{plan_id}")
def delete_plan(
    plan_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_subscription_plan(
        plan_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Subscription plan not found",
        )

    return deleted