from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.content_schema import (
    ContentCreate,
    ContentUpdate,
    ContentResponse,
)

from app.services.content_service import (
    create_content,
    get_all_contents,
    get_content_by_id,
    update_content,
    delete_content,
    search_contents,
    get_contents_by_genre,
    get_contents_by_language,
    get_contents_by_year,
    get_recently_added,
    get_trending_movies,
)

router = APIRouter(
    prefix="/contents",
    tags=["Content Management"],
)


@router.post("/", response_model=ContentResponse)
def create_new_content(
    content: ContentCreate,
    db: Session = Depends(get_db),
):
    return create_content(content, db)


@router.get("/", response_model=list[ContentResponse])
def get_contents(
    db: Session = Depends(get_db),
):
    return get_all_contents(db)


@router.get("/search/{search}", response_model=list[ContentResponse])
def search_content(
    search: str,
    db: Session = Depends(get_db),
):
    return search_contents(search, db)


@router.get("/genre/{genre_id}", response_model=list[ContentResponse])
def get_genre_contents(
    genre_id: int,
    db: Session = Depends(get_db),
):
    return get_contents_by_genre(genre_id, db)


@router.get("/language/{language}", response_model=list[ContentResponse])
def get_language_contents(
    language: str,
    db: Session = Depends(get_db),
):
    return get_contents_by_language(language, db)


@router.get("/year/{release_year}", response_model=list[ContentResponse])
def get_year_contents(
    release_year: int,
    db: Session = Depends(get_db),
):
    return get_contents_by_year(release_year, db)


@router.get("/recent", response_model=list[ContentResponse])
def recently_added(
    db: Session = Depends(get_db),
):
    return get_recently_added(db)


@router.get("/trending", response_model=list[ContentResponse])
def trending_movies(
    db: Session = Depends(get_db),
):
    return get_trending_movies(db)


@router.get("/{content_id}", response_model=ContentResponse)
def get_content(
    content_id: int,
    db: Session = Depends(get_db),
):
    content = get_content_by_id(content_id, db)

    if not content:
        raise HTTPException(
            status_code=404,
            detail="Content not found",
        )

    return content


@router.put("/{content_id}", response_model=ContentResponse)
def update_existing_content(
    content_id: int,
    content: ContentUpdate,
    db: Session = Depends(get_db),
):
    updated = update_content(
        content_id,
        content,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Content not found",
        )

    return updated


@router.delete("/{content_id}")
def delete_existing_content(
    content_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_content(
        content_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Content not found",
        )

    return {
        "message": "Content deleted successfully"
    }