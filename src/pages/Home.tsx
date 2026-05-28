import Hero from "../components/Hero";
import Features from "../components/Features";
import SkillsPanel from "../components/SkillsPanel";
import ProjectsCarousel from "../components/ProjectsCarousel";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import Pricing from "../components/Pricing";
import WeatherCard from "../components/WeatherCard";

import "./Home.css";

function Home() {
  return (
    <>

      {/* MAP + WEATHER SECTION */}

      <section className="location-weather-section">

        {/* LEFT SIDE */}

        <div className="map-wrapper">

          <div className="home-map-container">

            <iframe
              title="map"
              src="https://www.google.com/maps?q=Chandigarh&output=embed"
              loading="lazy"
            />

          </div>

        </div>

        {/* RIGHT SIDE */}

        <WeatherCard />

      </section>

      <Hero />

      <Features />

      <SkillsPanel />

      <ProjectsCarousel />

      <Pricing />

      <Breadcrumbs />

      <Footer />

    </>
  );
}

export default Home;