from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.watch_history_schema import (
    WatchHistoryCreate,
    WatchHistoryResponse,
)

from app.services.watch_history_service import (
    save_watch_history,
    get_continue_watching,
)

router = APIRouter(
    prefix="/watch-history",
    tags=["Watch History"],
)


@router.post("/", response_model=WatchHistoryResponse)
def save_history(
    history: WatchHistoryCreate,
    db: Session = Depends(get_db),
):
    return save_watch_history(history, db)


@router.get("/{user_id}")
def continue_watching(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_continue_watching(user_id, db)