from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.services.dashboard_service import (
    get_dashboard_statistics,
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get("/statistics")
def dashboard_statistics(
    db: Session = Depends(get_db),
):
    return get_dashboard_statistics(db)