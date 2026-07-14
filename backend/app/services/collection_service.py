from sqlalchemy.orm import Session

from app.models.collection import Collection
from app.schemas.collection_schema import (
    CollectionCreate,
    CollectionUpdate,
)


def create_collection(
    db: Session,
    collection: CollectionCreate,
):
    db_collection = Collection(**collection.model_dump())

    db.add(db_collection)
    db.commit()
    db.refresh(db_collection)

    return db_collection


def get_collections(db: Session):
    return db.query(Collection).all()


def get_user_collections(
    db: Session,
    user_id: int,
):
    return (
        db.query(Collection)
        .filter(Collection.user_id == user_id)
        .all()
    )


def get_collection(
    db: Session,
    collection_id: int,
):
    return (
        db.query(Collection)
        .filter(Collection.id == collection_id)
        .first()
    )


def update_collection(
    db: Session,
    collection_id: int,
    collection: CollectionUpdate,
):
    db_collection = get_collection(
        db,
        collection_id,
    )

    if not db_collection:
        return None

    update_data = collection.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_collection, key, value)

    db.commit()
    db.refresh(db_collection)

    return db_collection


def delete_collection(
    db: Session,
    collection_id: int,
):
    db_collection = get_collection(
        db,
        collection_id,
    )

    if not db_collection:
        return None

    db.delete(db_collection)
    db.commit()

    return db_collection