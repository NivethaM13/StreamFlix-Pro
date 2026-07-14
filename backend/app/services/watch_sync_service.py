from sqlalchemy.orm import Session

from app.models.watch_sync import WatchSync
from app.schemas.watch_sync_schema import (
    WatchSyncCreate,
    WatchSyncUpdate,
)


def create_watch_sync(
    db: Session,
    watch_sync: WatchSyncCreate,
):
    db_sync = WatchSync(**watch_sync.model_dump())

    db.add(db_sync)
    db.commit()
    db.refresh(db_sync)

    return db_sync


def get_watch_sync(db: Session):
    return (
        db.query(WatchSync)
        .order_by(WatchSync.updated_at.desc())
        .all()
    )


def get_watch_sync_by_user(
    db: Session,
    user_id: int,
):
    return (
        db.query(WatchSync)
        .filter(WatchSync.user_id == user_id)
        .order_by(WatchSync.updated_at.desc())
        .all()
    )


def get_watch_sync_by_id(
    db: Session,
    sync_id: int,
):
    return (
        db.query(WatchSync)
        .filter(WatchSync.id == sync_id)
        .first()
    )


def update_watch_sync(
    db: Session,
    sync_id: int,
    watch_sync: WatchSyncUpdate,
):
    db_sync = get_watch_sync_by_id(
        db,
        sync_id,
    )

    if not db_sync:
        return None

    update_data = watch_sync.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_sync, key, value)

    db.commit()
    db.refresh(db_sync)

    return db_sync


def delete_watch_sync(
    db: Session,
    sync_id: int,
):
    db_sync = get_watch_sync_by_id(
        db,
        sync_id,
    )

    if not db_sync:
        return None

    db.delete(db_sync)
    db.commit()

    return db_sync