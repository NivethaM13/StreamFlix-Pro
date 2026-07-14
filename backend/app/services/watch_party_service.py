import uuid
from sqlalchemy.orm import Session

from app.models.watch_party import WatchParty
from app.schemas.watch_party_schema import (
    WatchPartyCreate,
    WatchPartyUpdate,
)


def create_party(db: Session, party: WatchPartyCreate):
    party_code = str(uuid.uuid4())[:8].upper()

    db_party = WatchParty(
        host_user_id=party.host_user_id,
        content_id=party.content_id,
        party_code=party_code,
    )

    db.add(db_party)
    db.commit()
    db.refresh(db_party)

    return db_party


def get_parties(db: Session):
    return db.query(WatchParty).all()


def get_party(db: Session, party_id: int):
    return (
        db.query(WatchParty)
        .filter(WatchParty.id == party_id)
        .first()
    )


def join_party(db: Session, party_code: str):
    return (
        db.query(WatchParty)
        .filter(WatchParty.party_code == party_code)
        .first()
    )


def update_party(
    db: Session,
    party_id: int,
    party: WatchPartyUpdate,
):
    db_party = get_party(db, party_id)

    if not db_party:
        return None

    for key, value in party.model_dump(
        exclude_unset=True
    ).items():
        setattr(db_party, key, value)

    db.commit()
    db.refresh(db_party)

    return db_party


def delete_party(db: Session, party_id: int):
    db_party = get_party(db, party_id)

    if not db_party:
        return None

    db.delete(db_party)
    db.commit()

    return db_party