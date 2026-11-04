import Testimonials from "./sections/Testimonials";
import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import TechStack from "./sections/TechStack";
import Experience from "./sections/Experience";
import Achievements from "./sections/Achievements";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import LogoShowcase from "./sections/LogoShowcase";
import FeatureCards from "./sections/FeatureCards";
import CreatorNote from "./sections/CreatorNote";
import Navbar from "./components/NavBar";
import ResumeDownload from "./sections/ResumeDownload";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <ShowcaseSection />
    <LogoShowcase />
    <FeatureCards />
    <Experience />
    <Achievements />
    <TechStack />
    <ResumeDownload />
    <Testimonials />
    <Contact />
    <CreatorNote />
    <Footer />
  </>
);

export default App;
