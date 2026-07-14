from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.collection_schema import (
    CollectionCreate,
    CollectionUpdate,
    CollectionResponse,
)

from app.services.collection_service import (
    create_collection,
    get_collections,
    get_user_collections,
    get_collection,
    update_collection,
    delete_collection,
)

router = APIRouter(
    prefix="/collections",
    tags=["Collections"],
)


@router.post("/", response_model=CollectionResponse)
def create(
    collection: CollectionCreate,
    db: Session = Depends(get_db),
):
    return create_collection(db, collection)


@router.get("/", response_model=list[CollectionResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_collections(db)


@router.get("/user/{user_id}", response_model=list[CollectionResponse])
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_user_collections(db, user_id)


@router.put("/{collection_id}", response_model=CollectionResponse)
def update(
    collection_id: int,
    collection: CollectionUpdate,
    db: Session = Depends(get_db),
):
    updated = update_collection(
        db,
        collection_id,
        collection,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Collection not found",
        )

    return updated


@router.delete("/{collection_id}")
def delete(
    collection_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_collection(
        db,
        collection_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Collection not found",
        )

    return {
        "message": "Collection deleted successfully"
    }