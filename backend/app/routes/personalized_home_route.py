from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.services.personalized_home_service import (
    get_home_feed,
    get_continue_watching,
    get_trending,
    get_favorites,
    get_recommended_categories,
)

router = APIRouter(
    prefix="/personalized-home",
    tags=["AI Personalized Homepage"],
)


@router.get("/{user_id}")
def personalized_home(
    user_id: int,
    db: Session = Depends(get_db),
):
    return {
        "home_feed": get_home_feed(db, user_id),
        "continue_watching": get_continue_watching(db, user_id),
        "trending": get_trending(db),
        "favorites": get_favorites(db, user_id),
        "recommended_categories": get_recommended_categories(db),
    }