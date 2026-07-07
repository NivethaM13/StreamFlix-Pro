from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.watchlist_schema import (
    WatchlistCreate,
    WatchlistResponse,
)

from app.services.watchlist_service import (
    add_to_watchlist,
    get_watchlist,
    remove_from_watchlist,
)

router = APIRouter(
    prefix="/watchlist",
    tags=["Watchlist"],
)


@router.post("/", response_model=WatchlistResponse)
def add_movie_to_watchlist(
    watchlist: WatchlistCreate,
    db: Session = Depends(get_db),
):
    return add_to_watchlist(watchlist, db)


@router.get("/{user_id}", response_model=list[WatchlistResponse])
def get_user_watchlist(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_watchlist(user_id, db)


@router.delete("/{watchlist_id}")
def delete_watchlist_item(
    watchlist_id: int,
    db: Session = Depends(get_db),
):
    remove_from_watchlist(watchlist_id, db)

    return {
        "message": "Removed from watchlist"
    }