from sqlalchemy.orm import Session

from app.models.social_share import SocialShare
from app.schemas.social_share_schema import (
    SocialShareCreate,
    SocialShareUpdate,
)


def create_share(
    db: Session,
    share: SocialShareCreate,
):
    db_share = SocialShare(**share.model_dump())

    db.add(db_share)
    db.commit()
    db.refresh(db_share)

    return db_share


def get_shares(db: Session):
    return db.query(SocialShare).all()


def get_share(db: Session, share_id: int):
    return (
        db.query(SocialShare)
        .filter(SocialShare.id == share_id)
        .first()
    )


def update_share(
    db: Session,
    share_id: int,
    share: SocialShareUpdate,
):
    db_share = get_share(db, share_id)

    if not db_share:
        return None

    for key, value in share.model_dump(
        exclude_unset=True
    ).items():
        setattr(db_share, key, value)

    db.commit()
    db.refresh(db_share)

    return db_share


def delete_share(
    db: Session,
    share_id: int,
):
    db_share = get_share(db, share_id)

    if not db_share:
        return None

    db.delete(db_share)
    db.commit()

    return db_share