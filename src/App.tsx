import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Tools from "./pages/Tools";
import Certificates from "./pages/Certificates";
import Projects from "./pages/Projects";
import Ideas from "./pages/Ideas";
import Blogs from "./pages/Blogs";
import DSA from "./pages/DSA";
import Challenges from "./pages/Challenges";
import Internships from "./pages/Internships";
import Notes from "./pages/Notes";
import Documents from "./pages/Documents";
import Theories from "./pages/Theories";
import Roadmaps from "./pages/Roadmaps";
import Research from "./pages/Research";
import Events from "./pages/Events";
import Assignments from "./pages/Assignments";
import Campus from "./pages/Campus";
import Templates from "./pages/Templates";
import AICore from "./pages/AICore";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/certificates" element={<Certificates />} />
          <Route path="/tools/projects" element={<Projects />} />
          <Route path="/tools/ideas" element={<Ideas />} />
          <Route path="/tools/blogs" element={<Blogs />} />
          <Route path="/tools/dsa" element={<DSA />} />
          <Route path="/tools/challenges" element={<Challenges />} />
          <Route path="/tools/internships" element={<Internships />} />
          <Route path="/tools/notes" element={<Notes />} />
          <Route path="/tools/documents" element={<Documents />} />
          <Route path="/tools/theories" element={<Theories />} />
          <Route path="/tools/roadmaps" element={<Roadmaps />} />
          <Route path="/tools/research" element={<Research />} />
          <Route path="/tools/events" element={<Events />} />
          <Route path="/tools/assignments" element={<Assignments />} />
          <Route path="/tools/campus" element={<Campus />} />
          <Route path="/tools/templates" element={<Templates />} />
          <Route path="/tools/ai-core" element={<AICore />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
