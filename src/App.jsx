import AboutUsSection from "./components/AboutUsSection";
import DevelopmentProcess from "./components/DevelopmentProcess";
import FeaturedProjects from "./components/FeaturedProjects";
import HeroSection from "./components/HeroSection";
import OpenSourceProjects from "./components/OpenSourceProjects";
import ServicesSection from "./components/ServicesSection";
import StatisticsBar from "./components/StatisticsBar";

function App() {
  return (
    <>
      <HeroSection />
      <ServicesSection/>
      <AboutUsSection/>
      <DevelopmentProcess/>
      <FeaturedProjects/>
      <OpenSourceProjects/>
       <StatisticsBar/>
    </>
  );
}

export default App;
