from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.download_schema import (
    DownloadCreate,
    DownloadResponse,
)

from app.services.download_service import (
    add_download,
    get_downloads,
    delete_download,
    update_download_status,
)

router = APIRouter(
    prefix="/downloads",
    tags=["Download Management"],
)


@router.post("/", response_model=DownloadResponse)
def create_download(
    download: DownloadCreate,
    db: Session = Depends(get_db),
):
    return add_download(download, db)


@router.get("/{user_id}", response_model=list[DownloadResponse])
def get_user_downloads(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_downloads(user_id, db)


@router.put("/{download_id}/{status}", response_model=DownloadResponse)
def change_download_status(
    download_id: int,
    status: str,
    db: Session = Depends(get_db),
):
    updated = update_download_status(
        download_id,
        status,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Download not found",
        )

    return updated


@router.delete("/{download_id}")
def remove_download(
    download_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_download(
        download_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Download not found",
        )

    return {
        "message": "Download removed successfully"
    }