from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.audio_subtitle_schema import (
    AudioSubtitleCreate,
    AudioSubtitleUpdate,
    AudioSubtitleResponse,
)

from app.services.audio_subtitle_service import (
    create_audio_subtitle,
    get_audio_subtitles,
    get_content_languages,
    update_audio_subtitle,
    delete_audio_subtitle,
)

router = APIRouter(
    prefix="/audio-subtitles",
    tags=["Audio & Subtitle"],
)


@router.post("/", response_model=AudioSubtitleResponse)
def create(
    data: AudioSubtitleCreate,
    db: Session = Depends(get_db),
):
    return create_audio_subtitle(db, data)


@router.get("/", response_model=list[AudioSubtitleResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_audio_subtitles(db)


@router.get("/content/{content_id}")
def get_languages(
    content_id: int,
    db: Session = Depends(get_db),
):
    return get_content_languages(db, content_id)


@router.put("/{record_id}", response_model=AudioSubtitleResponse)
def update(
    record_id: int,
    data: AudioSubtitleUpdate,
    db: Session = Depends(get_db),
):
    updated = update_audio_subtitle(
        db,
        record_id,
        data,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return updated


@router.delete("/{record_id}")
def delete(
    record_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_audio_subtitle(
        db,
        record_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return {
        "message": "Audio & Subtitle deleted successfully"
    }