from sqlalchemy.orm import Session

from app.models.category import Category
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryUpdate,
)


def create_category(category: CategoryCreate, db: Session):
    new_category = Category(
        category_name=category.category_name,
        description=category.description,
        image=category.image,
        is_active=category.is_active,
    )

    db.add(new_category)
    db.commit()
    db.refresh(new_category)

    return new_category


def get_all_categories(db: Session):
    return db.query(Category).all()


def get_category_by_id(category_id: int, db: Session):
    return (
        db.query(Category)
        .filter(Category.id == category_id)
        .first()
    )


def update_category(
    category_id: int,
    category: CategoryUpdate,
    db: Session,
):
    existing = (
        db.query(Category)
        .filter(Category.id == category_id)
        .first()
    )

    if not existing:
        return None

    update_data = category.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing, key, value)

    db.commit()
    db.refresh(existing)

    return existing


def delete_category(category_id: int, db: Session):
    existing = (
        db.query(Category)
        .filter(Category.id == category_id)
        .first()
    )

    if not existing:
        return None

    db.delete(existing)
    db.commit()

    return {
        "message": "Category deleted successfully"
    }