import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SocialProof from "@/components/SocialProof";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import ToolsAndResources from "@/components/ToolsAndResources";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <SocialProof />
      <Benefits />
      <Testimonials />
      <Team />
      <ToolsAndResources />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
