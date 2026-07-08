from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.language_schema import (
    LanguageCreate,
    LanguageUpdate,
    LanguageResponse,
)

from app.services.language_service import (
    create_language,
    get_languages,
    get_language,
    update_language,
    delete_language,
)

router = APIRouter(
    prefix="/languages",
    tags=["Languages"],
)


@router.post(
    "/",
    response_model=LanguageResponse,
)
def create(
    language: LanguageCreate,
    db: Session = Depends(get_db),
):
    return create_language(db, language)


@router.get(
    "/",
    response_model=list[LanguageResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_languages(db)


@router.get(
    "/{language_id}",
    response_model=LanguageResponse,
)
def get_one(
    language_id: int,
    db: Session = Depends(get_db),
):
    language = get_language(db, language_id)

    if not language:
        raise HTTPException(
            status_code=404,
            detail="Language not found",
        )

    return language


@router.put(
    "/{language_id}",
    response_model=LanguageResponse,
)
def update(
    language_id: int,
    language: LanguageUpdate,
    db: Session = Depends(get_db),
):
    updated = update_language(
        db,
        language_id,
        language,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Language not found",
        )

    return updated


@router.delete("/{language_id}")
def delete(
    language_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_language(
        db,
        language_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Language not found",
        )

    return deleted