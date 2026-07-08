from sqlalchemy.orm import Session

from app.models.live_stream_model import LiveStream
from app.schemas.live_stream_schema import (
    LiveStreamCreate,
    LiveStreamUpdate,
)


def create_live_stream(
    db: Session,
    live_stream: LiveStreamCreate,
):
    db_live = LiveStream(**live_stream.model_dump())

    db.add(db_live)
    db.commit()
    db.refresh(db_live)

    return db_live


def get_live_streams(db: Session):
    return db.query(LiveStream).all()


def get_live_stream(
    db: Session,
    live_stream_id: int,
):
    return (
        db.query(LiveStream)
        .filter(LiveStream.id == live_stream_id)
        .first()
    )


def update_live_stream(
    db: Session,
    live_stream_id: int,
    live_stream: LiveStreamUpdate,
):
    db_live = get_live_stream(
        db,
        live_stream_id,
    )

    if not db_live:
        return None

    for key, value in live_stream.model_dump().items():
        setattr(db_live, key, value)

    db.commit()
    db.refresh(db_live)

    return db_live


def delete_live_stream(
    db: Session,
    live_stream_id: int,
):
    db_live = get_live_stream(
        db,
        live_stream_id,
    )

    if not db_live:
        return None

    db.delete(db_live)
    db.commit()

    return {
        "message": "Live stream deleted successfully"
    }