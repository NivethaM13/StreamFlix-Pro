from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.social_share_schema import (
    SocialShareCreate,
    SocialShareUpdate,
    SocialShareResponse,
)

from app.services.social_share_service import (
    create_share,
    get_shares,
    update_share,
    delete_share,
)

router = APIRouter(
    prefix="/social-share",
    tags=["Social Sharing"],
)


@router.post("/", response_model=SocialShareResponse)
def create(
    share: SocialShareCreate,
    db: Session = Depends(get_db),
):
    return create_share(db, share)


@router.get("/", response_model=list[SocialShareResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_shares(db)


@router.put("/{share_id}", response_model=SocialShareResponse)
def update(
    share_id: int,
    share: SocialShareUpdate,
    db: Session = Depends(get_db),
):
    updated = update_share(
        db,
        share_id,
        share,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Share record not found",
        )

    return updated


@router.delete("/{share_id}")
def delete(
    share_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_share(
        db,
        share_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Share record not found",
        )

    return {
        "message": "Share record deleted successfully"
    }