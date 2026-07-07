import Navbar from "../components/common/Navbar";
import HeroSection from "../components/common/HeroSection";
import TrendingSection from "../components/common/TrendingSection";
import PopularSection from "../components/common/PopularSection";
import TVShowsSection from "../components/common/TVShowsSection";
import GenreSection from "../components/common/GenreSection";
import Footer from "../components/common/Footer";


function Home() {
  return (
    <>
  <Navbar />
  <HeroSection />
  <TrendingSection />
  <PopularSection />
  <TVShowsSection />
  <GenreSection />
  <Footer />
</>
  );
}

export default Home;