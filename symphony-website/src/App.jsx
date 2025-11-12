import Navbar from "./components/Navbar";
import BannerVideo from "./components/BannerVideo";
import AirCoolingSolutions from "./components/AirCooloinSolution";
import StatisticsSection from "./components/StatisticsSection";
import ThinkingSection from "./components/ThinkingSection";
import SymphonyHeroSlider from "./components/SymphonyHeroSlider";
import GlobalSection from "./components/GlobalSection";
import Offices from "./components/Office";
import LifeAtSymphony from "./components/LifeAt";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: "80px" }}>
        <BannerVideo />
        <AirCoolingSolutions />
        <StatisticsSection />
        <ThinkingSection />
        <SymphonyHeroSlider/>
        <GlobalSection />
        <Offices />
        <LifeAtSymphony />
        <Footer />
      </div>
      {/* <div style={{ height: "200vh" }}></div> */}
    </>
  );
}

export default App;
