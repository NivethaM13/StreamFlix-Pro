from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.favorite_schema import (
    FavoriteCreate,
    FavoriteResponse,
)

from app.services.favorite_service import (
    add_favorite,
    get_favorites,
    remove_favorite,
)

router = APIRouter(
    prefix="/favorites",
    tags=["Favorites"],
)


@router.post("/", response_model=FavoriteResponse)
def add_movie_to_favorites(
    favorite: FavoriteCreate,
    db: Session = Depends(get_db),
):
    return add_favorite(favorite, db)


@router.get("/{user_id}", response_model=list[FavoriteResponse])
def get_user_favorites(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_favorites(user_id, db)


@router.delete("/{favorite_id}")
def delete_favorite(
    favorite_id: int,
    db: Session = Depends(get_db),
):
    remove_favorite(favorite_id, db)

    return {
        "message": "Removed from Favorites"
    }