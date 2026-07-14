from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.collection_item_schema import (
    CollectionItemCreate,
    CollectionItemResponse,
)

from app.services.collection_item_service import (
    add_movie_to_collection,
    get_collection_items,
    remove_movie_from_collection,
)

router = APIRouter(
    prefix="/collection-items",
    tags=["Collection Items"],
)


@router.post("/", response_model=CollectionItemResponse)
def create(
    item: CollectionItemCreate,
    db: Session = Depends(get_db),
):
    return add_movie_to_collection(db, item)


@router.get("/{collection_id}", response_model=list[CollectionItemResponse])
def get_items(
    collection_id: int,
    db: Session = Depends(get_db),
):
    return get_collection_items(
        db,
        collection_id,
    )


@router.delete("/{item_id}")
def delete(
    item_id: int,
    db: Session = Depends(get_db),
):
    deleted = remove_movie_from_collection(
        db,
        item_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Collection item not found",
        )

    return {
        "message": "Movie removed from collection"
    }