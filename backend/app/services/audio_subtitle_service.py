from sqlalchemy.orm import Session

from app.models.audio_subtitle import AudioSubtitle
from app.schemas.audio_subtitle_schema import (
    AudioSubtitleCreate,
    AudioSubtitleUpdate,
)


def create_audio_subtitle(
    db: Session,
    data: AudioSubtitleCreate,
):
    item = AudioSubtitle(**data.model_dump())

    db.add(item)
    db.commit()
    db.refresh(item)

    return item


def get_audio_subtitles(db: Session):
    return db.query(AudioSubtitle).all()


def get_content_languages(
    db: Session,
    content_id: int,
):
    return (
        db.query(AudioSubtitle)
        .filter(AudioSubtitle.content_id == content_id)
        .all()
    )


def update_audio_subtitle(
    db: Session,
    record_id: int,
    data: AudioSubtitleUpdate,
):
    item = (
        db.query(AudioSubtitle)
        .filter(AudioSubtitle.id == record_id)
        .first()
    )

    if not item:
        return None

    for key, value in data.model_dump(
        exclude_unset=True
    ).items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)

    return item


def delete_audio_subtitle(
    db: Session,
    record_id: int,
):
    item = (
        db.query(AudioSubtitle)
        .filter(AudioSubtitle.id == record_id)
        .first()
    )

    if not item:
        return None

    db.delete(item)
    db.commit()

    return item