from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.device_schema import (
    DeviceCreate,
    DeviceUpdate,
    DeviceResponse,
)

from app.services.device_service import (
    create_device,
    get_devices,
    get_devices_by_user,
    get_device,
    update_device,
    delete_device,
)

router = APIRouter(
    prefix="/devices",
    tags=["Devices"],
)


@router.post("/", response_model=DeviceResponse)
def create(
    device: DeviceCreate,
    db: Session = Depends(get_db),
):
    return create_device(db, device)


@router.get("/", response_model=list[DeviceResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_devices(db)


@router.get("/user/{user_id}", response_model=list[DeviceResponse])
def get_user_devices(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_devices_by_user(db, user_id)


@router.put("/{device_id}", response_model=DeviceResponse)
def update(
    device_id: int,
    device: DeviceUpdate,
    db: Session = Depends(get_db),
):
    updated = update_device(
        db,
        device_id,
        device,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Device not found",
        )

    return updated


@router.delete("/{device_id}")
def delete(
    device_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_device(db, device_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Device not found",
        )

    return {
        "message": "Device removed successfully"
    }