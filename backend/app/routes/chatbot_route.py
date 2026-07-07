from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.models.content import Content

router = APIRouter(
    prefix="/chatbot",
    tags=["AI Chat Assistant"],
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chatbot(
    request: ChatRequest,
    db: Session = Depends(get_db),
):
    message = request.message.lower()

    movies = []

    # Genre Search
    if "action" in message:
        movies = db.query(Content).filter(Content.genre_id == 1).limit(5).all()

    elif "comedy" in message:
        movies = db.query(Content).filter(Content.genre_id == 2).limit(5).all()

    elif "horror" in message:
        movies = db.query(Content).filter(Content.genre_id == 3).limit(5).all()

    elif "romance" in message:
        movies = db.query(Content).filter(Content.genre_id == 4).limit(5).all()

    elif "sci-fi" in message or "science" in message:
        movies = db.query(Content).filter(Content.genre_id == 5).limit(5).all()

    # Language Search
    elif "tamil" in message:
        movies = (
            db.query(Content)
            .filter(Content.language.ilike("%Tamil%"))
            .limit(5)
            .all()
        )

    elif "english" in message:
        movies = (
            db.query(Content)
            .filter(Content.language.ilike("%English%"))
            .limit(5)
            .all()
        )

    elif "hindi" in message:
        movies = (
            db.query(Content)
            .filter(Content.language.ilike("%Hindi%"))
            .limit(5)
            .all()
        )

    elif "telugu" in message:
        movies = (
            db.query(Content)
            .filter(Content.language.ilike("%Telugu%"))
            .limit(5)
            .all()
        )

    elif "malayalam" in message:
        movies = (
            db.query(Content)
            .filter(Content.language.ilike("%Malayalam%"))
            .limit(5)
            .all()
        )

    if movies:
        names = "\n".join([f"• {movie.title}" for movie in movies])

        return {
            "reply": f"🎬 Here are some movies for you:\n\n{names}"
        }

    return {
        "reply": (
            "🤖 Try asking:\n\n"
            "• Action movies\n"
            "• Comedy movies\n"
            "• Horror movies\n"
            "• Romance movies\n"
            "• Sci-Fi movies\n"
            "• Tamil movies\n"
            "• English movies\n"
            "• Hindi movies"
        )
    }