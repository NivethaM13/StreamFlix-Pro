from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import Base, engine
import app.models
from app.routes.subscription_plan_route import (
    router as subscription_plan_router,
)
from app.routes.subscription_payment_route import (
    router as subscription_payment_router,
)

from app.routes.notification_route import router as notification_router

from app.routes.content_route import (
    router as content_router,
)

from app.routes.dashboard_route import (
    router as dashboard_router,
)

from app.routes.report_route import router as report_router

from app.routes.recommendation_route import (
    router as recommendation_router,
)
from app.models.download import Download
from app.routes.download_route import router as download_router

from app.models.live_stream_model import LiveStream
from app.routes.favorite_route import router as favorite_router

from app.routes.season_route import router as season_router
from app.routes.episode_route import router as episode_router
from app.routes.category_route import (
    router as category_router,
)

from app.models.coupon import Coupon

from app.routes.coupon_route import router as coupon_router

from app.routes.watch_history_route import router as watch_history_router
from app.routes.chatbot_route import router as chatbot_router
from app.routes.watchlist_route import router as watchlist_router

from app.models.parental_control_model import ParentalControl

from app.models.content_analytics_model import ContentAnalytics

from app.models.ai_recommendation import AIRecommendation

from app.routes.ai_recommendation_route import (
    router as ai_recommendation_router,
)

from app.routes.content_analytics_route import router as content_analytics_router

from app.routes.parental_control_route import router as parental_control_router
from app.models.streaming_analytics import StreamingAnalytics

from app.routes.streaming_analytics_route import (
    router as streaming_analytics_router,
)

from app.routes.subscription_dashboard_route import (
    router as subscription_dashboard_router,
)

from app.models.device import Device

from app.routes.device_route import router as device_router

from app.config.database import Base, engine
from app.models.watch_sync import WatchSync

from app.routes.watch_sync_route import (
    router as watch_sync_router,
)



from app.routes.premium_content_route import (
    router as premium_content_router,
)

from app.models.advertisement import Advertisement


from app.routes.advertisement_route import (
    router as advertisement_router,
)

from app.routes.content_scheduler_route import (
    router as content_scheduler_router,
)

from app.models.collection import Collection
from app.models.collection_item import CollectionItem

from app.models.social_share import SocialShare

from app.routes.social_share_route import (
    router as social_share_router,
)



from app.routes.collection_route import (
    router as collection_router,
)

from app.routes.collection_item_route import (
    router as collection_item_router,
)

from app.routes.personalized_home_route import (
    router as personalized_home_router,
)

from app.models.search_history import SearchHistory

from app.routes.search_route import router as search_router

from app.models.content_scheduler import ContentScheduler
from app.models.watch_party import WatchParty

from app.routes.watch_party_route import (
    router as watch_party_router,
)

from app.models.notification_preference import NotificationPreference


from app.routes.notification_preference_route import (
    router as notification_preference_router,
)

from app.models.audio_subtitle import AudioSubtitle


from app.routes.audio_subtitle_route import (
    router as audio_subtitle_router,
)

from app.models.achievement import Achievement

from app.routes.achievement_route import (
    router as achievement_router,
)

from app.models.live_streaming_analytics import LiveStreamingAnalytics


from app.routes.live_streaming_analytics_route import (
    router as live_streaming_analytics_router,
)

from app.routes.revenue_analytics_route import (
    router as revenue_analytics_router,
)

from app.models.ai_recommendation_analytics import AIRecommendationAnalytics


from app.routes.ai_recommendation_analytics_route import (
    router as ai_recommendation_analytics_router,
)

from app.models.enterprise_analytics import EnterpriseAnalytics

from app.routes.enterprise_analytics_route import (
    router as enterprise_analytics_router,
)

from app.models.revenue_analytics import RevenueAnalytics

from app.models.language_model import Language

from app.routes.review_route import router as review_router
from app.routes.live_stream_route import router as live_stream_router
from app.routes.auth_route import router as auth_router
from app.routes.genre_route import router as genre_router
from app.routes.language_route import router as language_router
from app.models.trailer import Trailer

from app.routes.trailer_route import (
    router as trailer_router,
)

from app.models.content_moderation import ContentModeration

from app.routes.content_moderation_route import (
    router as content_moderation_router,
)

from app.models.audit_log import AuditLog

from app.routes.audit_log_route import router as audit_log_router
from app.routes.profile_route import router as profile_router


# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="StreamFlix Pro API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers

app.include_router(profile_router)
app.include_router(auth_router)
app.include_router(genre_router)
app.include_router(subscription_payment_router)
app.include_router(category_router)
app.include_router(season_router)
app.include_router(episode_router)
app.include_router(watch_history_router)
app.include_router(content_router)
app.include_router(watchlist_router)
app.include_router(recommendation_router)
app.include_router(chatbot_router)
app.include_router(coupon_router)
app.include_router(language_router)
app.include_router(favorite_router)
app.include_router(notification_router)
app.include_router(download_router)
app.include_router(advertisement_router)
app.include_router(trailer_router)
app.include_router(watch_party_router)
app.include_router(premium_content_router)
app.include_router(audit_log_router)
app.include_router(achievement_router)
app.include_router(social_share_router)
app.include_router(dashboard_router)

app.include_router(content_moderation_router)

app.include_router(revenue_analytics_router)
app.include_router(
    live_streaming_analytics_router
)
app.include_router(ai_recommendation_analytics_router)

app.include_router(enterprise_analytics_router)

app.include_router(audio_subtitle_router)
app.include_router(notification_preference_router)
app.include_router(personalized_home_router)
app.include_router(collection_router)
app.include_router(collection_item_router)
app.include_router(watch_sync_router)
app.include_router(device_router)
app.include_router(content_scheduler_router)
app.include_router(search_router)
app.include_router(content_analytics_router)
app.include_router(parental_control_router)
app.include_router(live_stream_router)
app.include_router(ai_recommendation_router)
app.include_router(subscription_dashboard_router)
app.include_router(streaming_analytics_router)


app.include_router(review_router)
app.include_router(subscription_plan_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to StreamFlix Pro API",
        "database": "streamflix_pro",
        "status": "Running"
    }