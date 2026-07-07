from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user_schema import UserRegister, UserLogin
from app.utils.password import hash_password, verify_password
from app.utils.jwt_handler import create_access_token


def register_user(user: UserRegister, db: Session):
    existing_user = db.query(User).filter(User.email == user.email).first()

    if existing_user:
        return None

    new_user = User(
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password),
        phone=user.phone,
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def login_user(user: UserLogin, db: Session):
    existing_user = db.query(User).filter(User.email == user.email).first()

    if not existing_user:
        return None

    if not verify_password(user.password, existing_user.password):
        return None

    access_token = create_access_token(
        data={
            "sub": existing_user.email,
            "role": existing_user.role.value
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": existing_user
    }

def get_all_users(db: Session):
    return db.query(User).all()