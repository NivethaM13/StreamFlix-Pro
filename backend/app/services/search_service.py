from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.search_history import SearchHistory
from app.models.content import Content
from app.schemas.search_history_schema import SearchHistoryCreate


def save_search(
    db: Session,
    search: SearchHistoryCreate,
):
    db_search = SearchHistory(**search.model_dump())

    db.add(db_search)
    db.commit()
    db.refresh(db_search)

    return db_search


def search_content(
    db: Session,
    keyword: str,
):
    return (
        db.query(Content)
        .filter(Content.title.ilike(f"%{keyword}%"))
        .all()
    )


def autocomplete(
    db: Session,
    keyword: str,
):
    return (
        db.query(Content.title)
        .filter(Content.title.ilike(f"{keyword}%"))
        .limit(10)
        .all()
    )


def search_history(
    db: Session,
    user_id: int,
):
    return (
        db.query(SearchHistory)
        .filter(SearchHistory.user_id == user_id)
        .order_by(SearchHistory.searched_at.desc())
        .limit(10)
        .all()
    )


def popular_searches(
    db: Session,
):
    return (
        db.query(
            SearchHistory.keyword,
            func.count(SearchHistory.id).label("count"),
        )
        .group_by(SearchHistory.keyword)
        .order_by(func.count(SearchHistory.id).desc())
        .limit(10)
        .all()
    )