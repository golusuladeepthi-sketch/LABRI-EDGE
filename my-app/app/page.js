 import Banner from "./components/Banner";
import Industries from "./components/Industries";
import AboutSection from "./components/AboutSection";
 import FeatureSection from "./components/FeatureSection";
 import SectionGrid from "./components/SectionGrid";
import TechStack from "./components/TechStack";
import BlogSection from "./components/BlogSection";
import Testimonials from "./components/Testimonials";
  

export default function Home() {
  return (
    <>
      <Banner />
      <Industries />
      <AboutSection />
       <FeatureSection />
       <SectionGrid/>
 
  
   
          <TechStack />
          <BlogSection />
          <Testimonials />
     </>
  );
}