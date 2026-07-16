from sqlalchemy.orm import Session

from app.models.revenue_analytics import RevenueAnalytics

from app.schemas.revenue_analytics_schema import (
    RevenueAnalyticsCreate,
    RevenueAnalyticsUpdate,
)


def create_revenue(db: Session, data: RevenueAnalyticsCreate):
    revenue = RevenueAnalytics(**data.model_dump())

    db.add(revenue)
    db.commit()
    db.refresh(revenue)

    return revenue


def get_all_revenue(db: Session):
    return db.query(RevenueAnalytics).all()


def get_revenue(db: Session, revenue_id: int):
    return (
        db.query(RevenueAnalytics)
        .filter(RevenueAnalytics.id == revenue_id)
        .first()
    )


def update_revenue(
    db: Session,
    revenue_id: int,
    data: RevenueAnalyticsUpdate,
):
    revenue = get_revenue(db, revenue_id)

    if not revenue:
        return None

    for key, value in data.model_dump(
        exclude_unset=True
    ).items():
        setattr(revenue, key, value)

    db.commit()
    db.refresh(revenue)

    return revenue


def delete_revenue(
    db: Session,
    revenue_id: int,
):
    revenue = get_revenue(db, revenue_id)

    if not revenue:
        return None

    db.delete(revenue)
    db.commit()

    return revenue