from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.revenue_analytics_schema import (
    RevenueAnalyticsCreate,
    RevenueAnalyticsUpdate,
    RevenueAnalyticsResponse,
)

from app.services.revenue_analytics_service import (
    create_revenue,
    get_all_revenue,
    update_revenue,
    delete_revenue,
)

router = APIRouter(
    prefix="/revenue-analytics",
    tags=["Revenue Analytics"],
)


@router.post("/", response_model=RevenueAnalyticsResponse)
def create(
    data: RevenueAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_revenue(db, data)


@router.get("/", response_model=list[RevenueAnalyticsResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_all_revenue(db)


@router.put("/{revenue_id}", response_model=RevenueAnalyticsResponse)
def update(
    revenue_id: int,
    data: RevenueAnalyticsUpdate,
    db: Session = Depends(get_db),
):
    revenue = update_revenue(
        db,
        revenue_id,
        data,
    )

    if not revenue:
        raise HTTPException(
            status_code=404,
            detail="Revenue record not found",
        )

    return revenue


@router.delete("/{revenue_id}")
def delete(
    revenue_id: int,
    db: Session = Depends(get_db),
):
    revenue = delete_revenue(
        db,
        revenue_id,
    )

    if not revenue:
        raise HTTPException(
            status_code=404,
            detail="Revenue record not found",
        )

    return {
        "message": "Revenue record deleted successfully"
    }