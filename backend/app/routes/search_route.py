from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.search_history_schema import (
    SearchHistoryCreate,
)

from app.services.search_service import (
    save_search,
    search_content,
    autocomplete,
    search_history,
    popular_searches,
)

router = APIRouter(
    prefix="/search",
    tags=["Smart Search"],
)


@router.post("/history")
def save(
    search: SearchHistoryCreate,
    db: Session = Depends(get_db),
):
    return save_search(db, search)


@router.get("/")
def search(
    keyword: str,
    db: Session = Depends(get_db),
):
    return search_content(db, keyword)


@router.get("/autocomplete")
def auto_complete(
    keyword: str,
    db: Session = Depends(get_db),
):
    return autocomplete(db, keyword)


@router.get("/history/{user_id}")
def history(
    user_id: int,
    db: Session = Depends(get_db),
):
    return search_history(db, user_id)


@router.get("/popular")
def popular(
    db: Session = Depends(get_db),
):
    return popular_searches(db)