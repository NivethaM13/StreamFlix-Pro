from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.config.database import get_db
from app.schemas.genre_schema import (
    GenreCreate,
    GenreUpdate,
    GenreResponse,
)
from app.services.genre_service import (
    create_genre,
    get_all_genres,
    get_genre_by_id,
    update_genre,
    delete_genre,
)

router = APIRouter(
    prefix="/genres",
    tags=["Genres"]
)


@router.post("/", response_model=GenreResponse)
def add_genre(genre: GenreCreate, db: Session = Depends(get_db)):
    new_genre = create_genre(genre, db)

    if new_genre is None:
        raise HTTPException(
            status_code=400,
            detail="Genre already exists"
        )

    return new_genre


@router.get("/", response_model=List[GenreResponse])
def view_all_genres(db: Session = Depends(get_db)):
    return get_all_genres(db)


@router.get("/{genre_id}", response_model=GenreResponse)
def view_genre(genre_id: int, db: Session = Depends(get_db)):
    genre = get_genre_by_id(genre_id, db)

    if genre is None:
        raise HTTPException(
            status_code=404,
            detail="Genre not found"
        )

    return genre


@router.put("/{genre_id}", response_model=GenreResponse)
def edit_genre(
    genre_id: int,
    genre: GenreUpdate,
    db: Session = Depends(get_db),
):
    updated_genre = update_genre(genre_id, genre, db)

    if updated_genre is None:
        raise HTTPException(
            status_code=404,
            detail="Genre not found"
        )

    return updated_genre


@router.delete("/{genre_id}")
def remove_genre(genre_id: int, db: Session = Depends(get_db)):
    deleted_genre = delete_genre(genre_id, db)

    if deleted_genre is None:
        raise HTTPException(
            status_code=404,
            detail="Genre not found"
        )

    return {"message": "Genre deleted successfully"}