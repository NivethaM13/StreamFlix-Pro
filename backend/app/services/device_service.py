from sqlalchemy.orm import Session

from app.models.device import Device
from app.schemas.device_schema import (
    DeviceCreate,
    DeviceUpdate,
)


def create_device(db: Session, device: DeviceCreate):
    db_device = Device(**device.model_dump())

    db.add(db_device)
    db.commit()
    db.refresh(db_device)

    return db_device


def get_devices(db: Session):
    return db.query(Device).order_by(Device.last_login.desc()).all()


def get_devices_by_user(db: Session, user_id: int):
    return (
        db.query(Device)
        .filter(Device.user_id == user_id)
        .order_by(Device.last_login.desc())
        .all()
    )


def get_device(db: Session, device_id: int):
    return (
        db.query(Device)
        .filter(Device.id == device_id)
        .first()
    )


def update_device(
    db: Session,
    device_id: int,
    device: DeviceUpdate,
):
    db_device = get_device(db, device_id)

    if not db_device:
        return None

    update_data = device.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(db_device, key, value)

    db.commit()
    db.refresh(db_device)

    return db_device


def delete_device(db: Session, device_id: int):
    db_device = get_device(db, device_id)

    if not db_device:
        return None

    db.delete(db_device)
    db.commit()

    return db_device