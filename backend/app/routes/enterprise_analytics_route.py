from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.enterprise_analytics_schema import (
    EnterpriseAnalyticsCreate,
    EnterpriseAnalyticsUpdate,
    EnterpriseAnalyticsResponse,
)

from app.services.enterprise_analytics_service import *

router = APIRouter(
    prefix="/enterprise-analytics",
    tags=["Enterprise Analytics"],
)


@router.post("/", response_model=EnterpriseAnalyticsResponse)
def create(
    data: EnterpriseAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_record(db, data)


@router.get("/", response_model=list[EnterpriseAnalyticsResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_all_records(db)


@router.put("/{record_id}", response_model=EnterpriseAnalyticsResponse)
def update(
    record_id: int,
    data: EnterpriseAnalyticsUpdate,
    db: Session = Depends(get_db),
):
    record = update_record(db, record_id, data)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return record


@router.delete("/{record_id}")
def delete(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = delete_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return {
        "message": "Deleted successfully"
    }