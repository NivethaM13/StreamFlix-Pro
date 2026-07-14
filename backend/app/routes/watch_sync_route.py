from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.watch_sync_schema import (
    WatchSyncCreate,
    WatchSyncUpdate,
    WatchSyncResponse,
)

from app.services.watch_sync_service import (
    create_watch_sync,
    get_watch_sync,
    get_watch_sync_by_user,
    get_watch_sync_by_id,
    update_watch_sync,
    delete_watch_sync,
)

router = APIRouter(
    prefix="/watch-sync",
    tags=["Watch Sync"],
)


@router.post("/", response_model=WatchSyncResponse)
def create(
    watch_sync: WatchSyncCreate,
    db: Session = Depends(get_db),
):
    return create_watch_sync(db, watch_sync)


@router.get("/", response_model=list[WatchSyncResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_watch_sync(db)


@router.get("/user/{user_id}", response_model=list[WatchSyncResponse])
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_watch_sync_by_user(db, user_id)


@router.put("/{sync_id}", response_model=WatchSyncResponse)
def update(
    sync_id: int,
    watch_sync: WatchSyncUpdate,
    db: Session = Depends(get_db),
):
    updated = update_watch_sync(
        db,
        sync_id,
        watch_sync,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Watch sync not found",
        )

    return updated


@router.delete("/{sync_id}")
def delete(
    sync_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_watch_sync(
        db,
        sync_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Watch sync not found",
        )

    return {
        "message": "Watch sync deleted successfully"
    }