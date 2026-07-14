from sqlalchemy.orm import Session

from app.models.collection_item import CollectionItem
from app.schemas.collection_item_schema import (
    CollectionItemCreate,
)


def add_movie_to_collection(
    db: Session,
    item: CollectionItemCreate,
):
    db_item = CollectionItem(**item.model_dump())

    db.add(db_item)
    db.commit()
    db.refresh(db_item)

    return db_item


def get_collection_items(
    db: Session,
    collection_id: int,
):
    return (
        db.query(CollectionItem)
        .filter(
            CollectionItem.collection_id == collection_id
        )
        .all()
    )


def remove_movie_from_collection(
    db: Session,
    item_id: int,
):
    item = (
        db.query(CollectionItem)
        .filter(CollectionItem.id == item_id)
        .first()
    )

    if not item:
        return None

    db.delete(item)
    db.commit()

    return item