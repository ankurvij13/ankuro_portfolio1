import Hero from "../components/Hero";
import Features from "../components/Features";
import SkillsPanel from "../components/SkillsPanel";
import ProjectsCarousel from "../components/ProjectsCarousel";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <SkillsPanel />
      <ProjectsCarousel />
      <Footer />
    </>
  );
}

export default Home;