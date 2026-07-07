from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.episode_schema import (
    EpisodeCreate,
    EpisodeUpdate,
    EpisodeResponse,
)

from app.services.episode_service import (
    create_episode,
    get_all_episodes,
    get_episode_by_id,
    update_episode,
    delete_episode,
)

router = APIRouter(
    prefix="/episodes",
    tags=["Episode Management"],
)


@router.post("/", response_model=EpisodeResponse)
def create_new_episode(
    episode: EpisodeCreate,
    db: Session = Depends(get_db),
):
    return create_episode(episode, db)


@router.get("/", response_model=list[EpisodeResponse])
def get_episodes(
    db: Session = Depends(get_db),
):
    return get_all_episodes(db)


@router.get("/{episode_id}", response_model=EpisodeResponse)
def get_episode(
    episode_id: int,
    db: Session = Depends(get_db),
):
    episode = get_episode_by_id(
        episode_id,
        db,
    )

    if not episode:
        raise HTTPException(
            status_code=404,
            detail="Episode not found",
        )

    return episode


@router.put("/{episode_id}", response_model=EpisodeResponse)
def update_existing_episode(
    episode_id: int,
    episode: EpisodeUpdate,
    db: Session = Depends(get_db),
):
    updated = update_episode(
        episode_id,
        episode,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Episode not found",
        )

    return updated


@router.delete("/{episode_id}")
def delete_existing_episode(
    episode_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_episode(
        episode_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Episode not found",
        )

    return deleted