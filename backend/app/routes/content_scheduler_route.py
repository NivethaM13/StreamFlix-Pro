from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.content_scheduler_schema import (
    ContentSchedulerCreate,
    ContentSchedulerUpdate,
    ContentSchedulerResponse,
)

from app.services.content_scheduler_service import (
    create_schedule,
    get_schedules,
    get_schedule,
    update_schedule,
    delete_schedule,
)

router = APIRouter(
    prefix="/content-scheduler",
    tags=["Content Scheduler"],
)


@router.post("/", response_model=ContentSchedulerResponse)
def create(
    schedule: ContentSchedulerCreate,
    db: Session = Depends(get_db),
):
    return create_schedule(db, schedule)


@router.get("/", response_model=list[ContentSchedulerResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_schedules(db)


@router.put("/{schedule_id}", response_model=ContentSchedulerResponse)
def update(
    schedule_id: int,
    schedule: ContentSchedulerUpdate,
    db: Session = Depends(get_db),
):
    updated = update_schedule(
        db,
        schedule_id,
        schedule,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found",
        )

    return updated


@router.delete("/{schedule_id}")
def delete(
    schedule_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_schedule(
        db,
        schedule_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found",
        )

    return {
        "message": "Schedule deleted successfully"
    }