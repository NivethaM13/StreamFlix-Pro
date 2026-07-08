import { Link } from "react-router-dom";

import DashboardNavbar from "../../components/user/DashboardNavbar";
import HeroBanner from "../../components/user/HeroBanner";
import ContinueWatchingSection from "../../components/user/ContinueWatchingSection";
import RecentlyAddedSection from "../../components/user/RecentlyAddedSection";
import RecommendedMovies from "../../components/user/RecommendedMovies";
import TrendingMovies from "../../components/user/TrendingMovies";
import PopularMovies from "../../components/user/PopularMovies";
import AIRecommendedMovies from "../../components/user/AIRecommendedMovies";
import GenresSection from "../../components/user/GenresSection";
import Footer from "../../components/user/Footer";
import AIChatAssistant from "../../components/user/AIChatAssistant";

function UserDashboard() {
  return (
    <div className="bg-black min-h-screen">
      <DashboardNavbar />

      <HeroBanner />

      {/* Quick Actions */}
      <section className="px-10 mt-10">
        <h2 className="text-3xl font-bold text-white mb-6">
          Quick Access
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <Link
            to="/profile"
            className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">👤</div>
            <h3 className="text-white text-xl font-bold">
              My Profile
            </h3>
          </Link>
<Link
  to="/live-tv"
  className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
>
  <div className="text-5xl mb-4">📺</div>
  <h3 className="text-white text-xl font-bold">
    Live TV
  </h3>
</Link>


          <Link
            to="/subscription-plans"
            className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">💳</div>
            <h3 className="text-white text-xl font-bold">
              Subscription
            </h3>
          </Link>

          <Link
            to="/payment-history"
            className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">📜</div>
            <h3 className="text-white text-xl font-bold">
              Payment History
            </h3>
          </Link>

          <Link
            to="/my-subscription"
            className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-white text-xl font-bold">
              My Plan
            </h3>
          </Link>

          <Link
            to="/my-downloads"
            className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-6 text-center transition duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">⬇️</div>
            <h3 className="text-white text-xl font-bold">
              My Downloads
            </h3>
          </Link>
        </div>
      </section>

      {/* Continue Watching */}
      <ContinueWatchingSection />

      {/* Recently Added */}
      <RecentlyAddedSection />

      {/* Recommended Movies */}
      <RecommendedMovies />

      {/* Trending Movies */}
      <TrendingMovies />

      {/* Popular Movies */}
      <PopularMovies />

      {/* AI Recommended Movies */}
      <AIRecommendedMovies />

      {/* Genres */}
      <GenresSection />

      {/* Footer */}
      <Footer />

      {/* AI Chat Assistant */}
      <AIChatAssistant />
    </div>
  );
}

export default UserDashboard;