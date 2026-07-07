from sqlalchemy.orm import Session

from app.models.episode import Episode
from app.schemas.episode_schema import (
    EpisodeCreate,
    EpisodeUpdate,
)


def create_episode(
    episode: EpisodeCreate,
    db: Session,
):
    new_episode = Episode(**episode.model_dump())

    db.add(new_episode)
    db.commit()
    db.refresh(new_episode)

    return new_episode


def get_all_episodes(db: Session):
    return db.query(Episode).all()


def get_episode_by_id(
    episode_id: int,
    db: Session,
):
    return db.query(Episode).filter(
        Episode.id == episode_id
    ).first()


def update_episode(
    episode_id: int,
    episode: EpisodeUpdate,
    db: Session,
):
    existing = db.query(Episode).filter(
        Episode.id == episode_id
    ).first()

    if not existing:
        return None

    update_data = episode.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing, key, value)

    db.commit()
    db.refresh(existing)

    return existing


def delete_episode(
    episode_id: int,
    db: Session,
):
    existing = db.query(Episode).filter(
        Episode.id == episode_id
    ).first()

    if not existing:
        return None

    db.delete(existing)
    db.commit()

    return {"message": "Episode deleted successfully"}