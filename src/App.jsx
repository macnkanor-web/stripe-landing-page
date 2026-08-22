import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoBar from "./components/LogoBar";
import FeatureSection from "./components/FeatureSection";
import AIRecommendation from "./components/AIRecommendation";
import VideoBanner from "./components/VideoBanner";
import StatsBand from "./components/StatsBand";
import EnterpriseSection from "./components/EnterpriseSection";
import StartupSection from "./components/StartupSection";
import PlatformSection from "./components/PlatformSection";
import InfraSection from './components/InfraSection'
import WhatsHappeningSection from './components/WhatsHappeningSection'
import CTASection from './components/CTASection'

function App() {
  return (
    <>
      <div className="top-wrapper">
        <div className="top-gradient"></div>

        <Navbar />
        <Hero />
      </div>

      <LogoBar />

      <FeatureSection />

      <AIRecommendation />

      <VideoBanner />

      <StatsBand />

      <EnterpriseSection />

      <StartupSection />

      <PlatformSection />

      <InfraSection />

      <WhatsHappeningSection />
      <CTASection />
    </>
  );
}

export default App;