import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import AboutSection from "../../components/About_section/About_section";
import Footer from "../../components/Footer/Footer";
import { usePageTitle } from "../../hooks/usePageTitle";

const About = () => {
  usePageTitle("Ashion - About Us");
  return (
    <div className="About">
      <Navbar />
      <PageTracks namePage="About" />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default About;
