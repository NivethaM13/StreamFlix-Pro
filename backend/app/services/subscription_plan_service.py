from sqlalchemy.orm import Session

from app.models.subscription_plan import SubscriptionPlan
from app.schemas.subscription_plan_schema import (
    SubscriptionPlanCreate,
    SubscriptionPlanUpdate,
)


def create_subscription_plan(
    plan: SubscriptionPlanCreate,
    db: Session,
):
    new_plan = SubscriptionPlan(
        plan_name=plan.plan_name,
        description=plan.description,
        price=plan.price,
        duration_days=plan.duration_days,
        max_profiles=plan.max_profiles,
        screens=plan.screens,
        video_quality=plan.video_quality,
        ads_enabled=plan.ads_enabled,
    )

    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)

    return new_plan


def get_all_subscription_plans(db: Session):
    return db.query(SubscriptionPlan).all()


def get_subscription_plan_by_id(
    plan_id: int,
    db: Session,
):
    return (
        db.query(SubscriptionPlan)
        .filter(SubscriptionPlan.id == plan_id)
        .first()
    )


def update_subscription_plan(
    plan_id: int,
    plan: SubscriptionPlanUpdate,
    db: Session,
):
    existing_plan = (
        db.query(SubscriptionPlan)
        .filter(SubscriptionPlan.id == plan_id)
        .first()
    )

    if not existing_plan:
        return None

    update_data = plan.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_plan, key, value)

    db.commit()
    db.refresh(existing_plan)

    return existing_plan


def delete_subscription_plan(
    plan_id: int,
    db: Session,
):
    existing_plan = (
        db.query(SubscriptionPlan)
        .filter(SubscriptionPlan.id == plan_id)
        .first()
    )

    if not existing_plan:
        return None

    db.delete(existing_plan)
    db.commit()

    return {
        "message": "Subscription plan deleted successfully"
    }