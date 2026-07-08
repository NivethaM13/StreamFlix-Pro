from sqlalchemy.orm import Session

from app.models.parental_control_model import ParentalControl
from app.schemas.parental_control_schema import (
    ParentalControlCreate,
    ParentalControlUpdate,
)


def create_parental_control(
    db: Session,
    parental_control: ParentalControlCreate,
):
    db_parent = ParentalControl(
        **parental_control.model_dump()
    )

    db.add(db_parent)
    db.commit()
    db.refresh(db_parent)

    return db_parent


def get_parental_controls(db: Session):
    return db.query(ParentalControl).all()


def get_parental_control(
    db: Session,
    parental_control_id: int,
):
    return (
        db.query(ParentalControl)
        .filter(
            ParentalControl.id == parental_control_id
        )
        .first()
    )


def update_parental_control(
    db: Session,
    parental_control_id: int,
    parental_control: ParentalControlUpdate,
):
    db_parent = get_parental_control(
        db,
        parental_control_id,
    )

    if not db_parent:
        return None

    for key, value in parental_control.model_dump().items():
        setattr(db_parent, key, value)

    db.commit()
    db.refresh(db_parent)

    return db_parent


def delete_parental_control(
    db: Session,
    parental_control_id: int,
):
    db_parent = get_parental_control(
        db,
        parental_control_id,
    )

    if not db_parent:
        return None

    db.delete(db_parent)
    db.commit()

    return {
        "message": "Parental Control deleted successfully"
    }