from datetime import datetime
from sqlalchemy.orm import Session

from app.models.advertisement import Advertisement
from app.schemas.advertisement_schema import (
    AdvertisementCreate,
    AdvertisementUpdate,
)


def create_ad(db: Session, ad: AdvertisementCreate):
    db_ad = Advertisement(**ad.model_dump())

    db.add(db_ad)
    db.commit()
    db.refresh(db_ad)

    return db_ad


def get_ads(db: Session):
    now = datetime.now()

    return (
        db.query(Advertisement)
        .filter(
            Advertisement.is_active == True,
        )
        .all()
    )


def get_ad(db: Session, ad_id: int):
    return (
        db.query(Advertisement)
        .filter(Advertisement.id == ad_id)
        .first()
    )


def update_ad(
    db: Session,
    ad_id: int,
    ad: AdvertisementUpdate,
):
    db_ad = get_ad(db, ad_id)

    if not db_ad:
        return None

    for key, value in ad.model_dump(
        exclude_unset=True
    ).items():
        setattr(db_ad, key, value)

    db.commit()
    db.refresh(db_ad)

    return db_ad


def delete_ad(
    db: Session,
    ad_id: int,
):
    db_ad = get_ad(db, ad_id)

    if not db_ad:
        return None

    db.delete(db_ad)
    db.commit()

    return db_ad