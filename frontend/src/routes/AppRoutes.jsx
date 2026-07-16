import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProfile from "../pages/user/AddProfile";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Profile from "../pages/user/Profile";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManagerDashboard from "../pages/manager/ManagerDashboard";
import UserDashboard from "../pages/user/UserDashboard";
import EditProfile from "../pages/user/EditProfile";
import ProtectedRoute from "./ProtectedRoute";
import MyCollections from "../pages/user/MyCollections";
import ContentScheduler from "../pages/admin/ContentScheduler";

import PremiumContent from "../pages/user/PremiumContent";
import ContinueWatching from "../pages/user/ContinueWatching";
import ManagerReviews from "../pages/manager/ManagerReviews";
import LiveTV from "../pages/user/LiveTV";
import Analytics from "../pages/admin/Analytics";

import ContentModeration from "../pages/admin/ContentModeration";

import EnterpriseAnalyticsDashboard from "../pages/admin/EnterpriseAnalyticsDashboard";

import ParentalControls from "../pages/parental/ParentalControls";
import AddParentalControl from "../pages/parental/AddParentalControl";
import EditParentalControl from "../pages/parental/EditParentalControl";

import Languages from "../pages/language/Languages";
import AddLanguage from "../pages/language/AddLanguage";
import EditLanguage from "../pages/language/EditLanguage";

import AnalyticsDashboard from "../pages/admin/contentAnalytics/AnalyticsDashboard";

import RevenueAnalytics from "../pages/admin/RevenueAnalytics";

import AIRecommendationAnalytics from "../pages/admin/AIRecommendationAnalytics";


import Genres from "../pages/admin/Genres";
import AddGenre from "../pages/admin/AddGenre";
import EditGenre from "../pages/admin/EditGenre";

import CouponList from "../pages/admin/coupons/CouponList";
import AddCoupon from "../pages/admin/coupons/AddCoupon";
import EditCoupon from "../pages/admin/coupons/EditCoupon";


import Episodes from "../pages/admin/Episodes";
import AddEpisode from "../pages/admin/AddEpisode";
import EditEpisode from "../pages/admin/EditEpisode";

import Users from "../pages/admin/Users";

import Payments from "../pages/admin/Payments";

import LiveStreams from "../pages/live/LiveStreams";
import AddLiveStream from "../pages/live/AddLiveStream";
import EditLiveStream from "../pages/live/EditLiveStream";

import UserSubscriptionPlans from "../pages/user/SubscriptionPlans";
import PaymentHistory from "../pages/user/PaymentHistory";
import MySubscription from "../pages/user/MySubscription";

import Notifications from "../pages/user/Notifications";
import AuditLogs from "../pages/admin/AuditLogs";
import MyDownloads from "../pages/user/MyDownloads";


import DashboardStatistics from "../pages/admin/DashboardStatistics";

import Reports from "../pages/admin/Reports";

import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../layouts/UserLayout";
import ManagerLayout from "../layouts/ManagerLayout";


import Contents from "../pages/admin/Contents";
import AddContent from "../pages/admin/AddContent";
import EditContent from "../pages/admin/EditContent";

import Watchlist from "../pages/user/Watchlist";

import PersonalizedHome from "../pages/user/PersonalizedHome";

import SmartSearch from "../pages/user/SmartSearch";

import WatchParty from "../pages/user/WatchParty";

import AudioSubtitleManagement from "../pages/admin/AudioSubtitleManagement";

import LiveStreamingAnalytics from "../pages/admin/LiveStreamingAnalytics";

import Seasons from "../pages/admin/Seasons";
import AddSeason from "../pages/admin/AddSeason";
import EditSeason from "../pages/admin/EditSeason";

import Categories from "../pages/admin/Categories";
import AddCategory from "../pages/admin/AddCategory";
import EditCategory from "../pages/admin/EditCategory";

import SubscriptionDashboard from "../pages/user/SubscriptionDashboard";

import DeviceManagement from "../pages/user/DeviceManagement";

import MovieDetails from "../pages/user/MovieDetails";
import Favorites from "../pages/user/Favorites";
import VideoPlayer from "../pages/user/VideoPlayer";

import StreamingAnalytics from "../pages/admin/StreamingAnalytics";

import TrailerManagement from "../pages/admin/TrailerManagement";
import AdvertisementManagement from "../pages/admin/AdvertisementManagement";

import NotificationPreferences from "../pages/user/NotificationPreferences";
import SocialSharing from "../pages/user/SocialSharing";

import AchievementDashboard from "../pages/user/AchievementDashboard";

import AIRecommendations from "../pages/admin/AIRecommendations";

import SubscriptionPlans from "../pages/admin/SubscriptionPlans";
import AddSubscriptionPlan from "../pages/admin/AddSubscriptionPlan";
import EditSubscriptionPlan from "../pages/admin/EditSubscriptionPlan";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User */}

        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

<Route
  path="/admin/users"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Users />
    </ProtectedRoute>
  }
/>

<Route
  path="/watch/:id"
  element={<VideoPlayer />}
/>

<Route
  path="/admin/analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Analytics />
    </ProtectedRoute>
  }
/>
<Route
  path="/watchlist"
  element={<Watchlist />}
/>

<Route
  path="/favorites"
  element={<Favorites />}
/>

<Route
  path="/notifications"
  element={<Notifications />}
/>

<Route
  path="/my-downloads"
  element={<MyDownloads />}
/>

<Route
  path="/movie/:id"
  element={<MovieDetails />}
/>

<Route
  path="/admin/payments"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Payments />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/ai-recommendations"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AIRecommendations />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/ai-recommendation-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AIRecommendationAnalytics />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/enterprise-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EnterpriseAnalyticsDashboard />
    </ProtectedRoute>
  }
/>



<Route
  path="/admin/content-moderation"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <ContentModeration />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/live-streaming-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <LiveStreamingAnalytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/revenue-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <RevenueAnalytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/notification-preferences"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <NotificationPreferences />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/audio-subtitles"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AudioSubtitleManagement />
    </ProtectedRoute>
  }
/>



<Route
  path="/subscription-dashboard"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <SubscriptionDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/content-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AnalyticsDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/premium-content"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <PremiumContent />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/trailers"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <TrailerManagement />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/advertisements"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdvertisementManagement />
    </ProtectedRoute>
  }
/>


<Route
  path="/smart-search"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <SmartSearch />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/content-scheduler"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <ContentScheduler />
    </ProtectedRoute>
  }
/>

<Route
  path="/watch-party"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <WatchParty />
    </ProtectedRoute>
  }
/>

<Route
  path="/social-sharing"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <SocialSharing />
    </ProtectedRoute>
  }
/>

<Route
  path="/devices"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <DeviceManagement />
    </ProtectedRoute>
  }
/>

<Route
  path="/continue-watching"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <ContinueWatching />
    </ProtectedRoute>
  }
/>

<Route
  path="/my-collections"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <MyCollections />
    </ProtectedRoute>
  }
/>


<Route
  path="/achievements"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <AchievementDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/personalized-home"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <PersonalizedHome />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/dashboard-statistics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <DashboardStatistics />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/audit-logs"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AuditLogs />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/streaming-analytics"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <StreamingAnalytics />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/parental-controls"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <ParentalControls />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/parental-controls/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddParentalControl />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/parental-controls/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditParentalControl />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/reports"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Reports />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/coupons"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <CouponList />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/coupons/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddCoupon />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/coupons/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditCoupon />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/languages"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Languages />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/languages/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddLanguage />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/languages/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditLanguage />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/live-streams"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <LiveStreams />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/live-streams/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddLiveStream />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/live-streams/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditLiveStream />
    </ProtectedRoute>
  }
/>

<Route
  path="/live-tv"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <LiveTV />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/seasons"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Seasons />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/seasons/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddSeason />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/seasons/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditSeason />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/episodes"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Episodes />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/episodes/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddEpisode />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/episodes/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditEpisode />
    </ProtectedRoute>
  }
/>


<Route
  path="/subscription-plans"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <UserSubscriptionPlans />
    </ProtectedRoute>
  }
/>

<Route
  path="/my-subscription"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <MySubscription />
    </ProtectedRoute>
  }
/>

<Route
  path="/payment-history"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <PaymentHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/genres"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Genres />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/genres/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddGenre />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/genres/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditGenre />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/contents"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Contents />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/contents/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddContent />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/contents/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditContent />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/live-streams"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <LiveStreams />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/live-streams/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddLiveStream />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/live-streams/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditLiveStream />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/categories"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <Categories />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/categories/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddCategory />
    </ProtectedRoute>
  }
/>
<Route
  path="/manager/reviews"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <ManagerReviews />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/categories/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditCategory />
    </ProtectedRoute>
  }
/>


        <Route
  path="/admin/subscription-plans"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <SubscriptionPlans />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/subscription-plans/add"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AddSubscriptionPlan />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/subscription-plans/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditSubscriptionPlan />
    </ProtectedRoute>
  }
/>



<Route
  path="/add-profile"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <AddProfile />
    </ProtectedRoute>
  }
/>


        {/* Content Manager */}

        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />


        <Route
  path="/manager/contents"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <Contents />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/contents/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddContent />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/contents/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditContent />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/categories"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <Categories />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/categories/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddCategory />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/categories/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditCategory />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/genres"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <Genres />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/genres/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddGenre />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/genres/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditGenre />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/seasons"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <Seasons />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/seasons/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddSeason />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/seasons/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditSeason />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/episodes"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <Episodes />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/episodes/add"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <AddEpisode />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/episodes/edit/:id"
  element={
    <ProtectedRoute allowedRoles={["CONTENT_MANAGER"]}>
      <EditEpisode />
    </ProtectedRoute>
  }
/>



        <Route
  path="/profile"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <Profile />
    </ProtectedRoute>
  }
/>

<Route
  path="/edit-profile"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <EditProfile />
    </ProtectedRoute>
  }
/>

        {/* Admin */}
<Route
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdminLayout />
    </ProtectedRoute>
  }
>

  <Route
    path="/admin"
    element={<AdminDashboard />}
  />

  <Route
    path="/admin/users"
    element={<Users />}
  />

  <Route
    path="/admin/analytics"
    element={<Analytics />}
  />

  <Route
    path="/admin/content-analytics"
    element={<AnalyticsDashboard />}
  />

  <Route
    path="/admin/dashboard-statistics"
    element={<DashboardStatistics />}
  />

  <Route
    path="/admin/audit-logs"
    element={<AuditLogs />}
  />

  <Route
    path="/admin/streaming-analytics"
    element={<StreamingAnalytics />}
  />

  <Route
    path="/admin/reports"
    element={<Reports />}
  />

  <Route
    path="/admin/ai-recommendations"
    element={<AIRecommendations />}
  />

</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;