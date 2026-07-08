from sqlalchemy.orm import Session
from sqlalchemy.orm import joinedload

from app.models.download import Download
from app.schemas.download_schema import DownloadCreate


def add_download(
    download: DownloadCreate,
    db: Session,
):
    existing = (
        db.query(Download)
        .filter(
            Download.user_id == download.user_id,
            Download.content_id == download.content_id,
        )
        .first()
    )

    if existing:
        return existing

    new_download = Download(
        **download.model_dump()
    )

    db.add(new_download)
    db.commit()
    db.refresh(new_download)

    return new_download


def get_downloads(
    user_id: int,
    db: Session,
):
    return (
        db.query(Download)
        .options(joinedload(Download.content))
        .filter(Download.user_id == user_id)
        .all()
    )


def delete_download(
    download_id: int,
    db: Session,
):
    download = (
        db.query(Download)
        .filter(Download.id == download_id)
        .first()
    )

    if not download:
        return None

    db.delete(download)
    db.commit()

    return True


def update_download_status(
    download_id: int,
    status: str,
    db: Session,
):
    download = (
        db.query(Download)
        .filter(Download.id == download_id)
        .first()
    )

    if not download:
        return None

    download.status = status

    db.commit()
    db.refresh(download)

    return download