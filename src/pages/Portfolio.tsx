import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight, Layers, Database, Globe, Cpu, MessageSquare } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      id: "01",
      title: "Neural_Analytics_Pro",
      client: "FinTech Enterprise",
      category: "AI Infrastructure",
      description: "A real-time machine learning pipeline processing 50M+ daily data points for predictive market analysis. Reduced latency by 400%.",
      tech: ["Python", "TensorFlow", "AWS Kinesis", "React"],
      pattern: "bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-background to-background"
    },
    {
      id: "02",
      title: "Omni_Commerce_V2",
      client: "Global Retailer",
      category: "Mobile Ecosystem",
      description: "Complete overhaul of a legacy mobile app into a React Native ecosystem with offline-first architecture and sub-second inventory sync.",
      tech: ["React Native", "Node.js", "Redis", "Stripe Connect"],
      pattern: "bg-[linear-gradient(45deg,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-900 to-red-900/20"
    },
    {
      id: "03",
      title: "Nexus_Portal",
      client: "Logistics Giant",
      category: "Web Platform",
      description: "Mission-critical logistics dashboard serving 50k+ daily users. Features real-time fleet tracking and automated dispatch algorithms.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
      pattern: "bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-background to-background"
    },
    {
      id: "04",
      title: "Sentient_Support",
      client: "SaaS Unicorn",
      category: "LLM Integration",
      description: "RAG-based customer support agent capable of resolving 80% of Tier-1 tickets autonomously with human-like context awareness.",
      tech: ["OpenAI API", "Pinecone", "FastAPI", "React"],
      pattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-800/10 via-background to-background"
    },
    {
      id: "05",
      title: "Medi_Connect_Secure",
      client: "Healthcare Provider",
      category: "HIPAA Mobile",
      description: "End-to-end encrypted telemedicine platform. Engineered for zero-knowledge privacy while maintaining high-quality video streams.",
      tech: ["WebRTC", "Firebase", "Encryption", "Native Modules"],
      pattern: "bg-[linear-gradient(to_right,_var(--tw-gradient-stops))] from-neutral-900 via-red-900/10 to-neutral-900"
    },
    {
      id: "06",
      title: "Velocity_Engine",
      client: "Automotive Tech",
      category: "IoT Dashboard",
      description: "Telemetry visualization platform for connected vehicles. Processes sensor data in milliseconds to provide preventative maintenance alerts.",
      tech: ["Vue.js", "Go", "InfluxDB", "WebSocket"],
      pattern: "bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-red-600/10 via-background to-background"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-red-900 selection:text-white border-x border-white/5 max-w-[1440px] mx-auto box-content shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)]">
      <Navbar />
      
      {/* 1. ARCHITECTURAL HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col justify-end pb-20 bg-background border-b border-border/50 overflow-hidden pt-24">
        
        {/* Background: Abstract Data Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-border/30 bg-gradient-to-b from-background via-red-950/5 to-background pointer-events-none" />
        
        {/* Massive Background Text watermark */}
        <div className="absolute bottom-0 left-[-5%] text-[25vw] font-bold leading-none text-foreground/5 pointer-events-none select-none tracking-tighter uppercase z-0">
          ARCHIVE
        </div>

        {/* The "Red Line" Graphic - Continuous Vertical Line */}
        <div className="absolute left-8 md:left-[50%] top-0 bottom-0 w-px bg-red-600/20 z-0 hidden md:block">
          <div className="sticky top-1/2 w-2 h-2 -ml-1 bg-red-600 shadow-[0_0_15px_red]" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Meta Data Bar */}
          <div className="flex justify-between items-end border-b border-red-600 mb-12 pb-4">
             <div className="flex flex-col">
                <span className="font-mono text-xs text-red-600 mb-1"> // DEPLOYMENT_LOG</span>
                <span className="font-bold text-sm tracking-widest uppercase">Volume 01 — 2024</span>
             </div>
             <div className="hidden md:flex flex-col text-right">
                <span className="font-mono text-xs text-muted-foreground mb-1">TOTAL_SHIPPED</span>
                <span className="font-bold text-4xl leading-none">100<span className="text-red-600">+</span></span>
             </div>
          </div>

          {/* Main Typographic Headline */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] uppercase">
                Engineered <br />
                <span className="outline-text text-transparent bg-clip-text bg-gradient-to-b from-transparent to-transparent stroke-foreground" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>
                  Reality
                </span>
                <span className="text-red-600">.</span>
              </h1>
            </div>

            {/* Floating Description Block */}
            <div className="flex flex-col justify-end pb-4">
              <div className="max-w-md bg-background/80 backdrop-blur-sm border-l-2 border-red-600 pl-6 py-2">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We do not build "websites." We architect digital infrastructure. 
                  <span className="text-foreground font-semibold block mt-2">
                    Below is the evidence of our impact.
                  </span>
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED PROJECT (The Spotlight) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
         <div className="w-full relative z-10">
            <div className="flex items-end justify-between mb-12">
               <h2 className="text-4xl font-bold tracking-tight">Featured Deployment</h2>
               <div className="hidden md:block h-px flex-grow bg-border/50 mx-8 mb-4"></div>
               <span className="hidden md:block font-mono text-red-600">CASE_STUDY_001</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-0 border border-border/50 bg-card overflow-hidden group">
               {/* Image/Visual Side */}
               <div className="relative h-[400px] lg:h-auto overflow-hidden bg-neutral-900">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-shimmer" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Abstract Code Pattern */}
                  <div className="absolute inset-0 p-8 font-mono text-xs text-red-600/20 whitespace-pre overflow-hidden select-none">
                     {`import { NeuralNetwork } from '@redline/ai';\n\nconst architecture = new NeuralNetwork({\n  layers: [1024, 512, 256],\n  activation: 'relu',\n  optimizer: 'adam'\n});\n\nawait architecture.deploy();\n// System Status: ONLINE`}
                  </div>
               </div>

               {/* Content Side */}
               <div className="p-8 md:p-16 flex flex-col justify-center border-l-0 lg:border-l border-border/50">
                  <div className="flex items-center gap-2 mb-6">
                     <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider">Spotlight</span>
                     <span className="text-xs font-mono text-muted-foreground uppercase">FinTech Sector</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 group-hover:text-red-600 transition-colors duration-300">
                     Quantum_Trade Platform
                  </h3>
                  
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                     We re-engineered the core trading engine for a major fintech player. The result was a 400% reduction in latency and the ability to handle 50M+ concurrent websocket connections.
                  </p>

                  <div className="flex flex-wrap gap-3 mb-10">
                     {["Rust", "WebAssembly", "Kafka", "React"].map((t) => (
                        <span key={t} className="font-mono text-xs border border-border px-3 py-1 text-muted-foreground">
                           {t}
                        </span>
                     ))}
                  </div>

                  <Button variant="outline" className="w-fit border-border hover:border-red-600 hover:text-red-600 group/btn">
                     Read Case Study <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
               </div>
            </div>
         </div>
      </section>

      {/* 3. PROJECT ARCHIVE GRID */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border/50">
        <div className="w-full">
            <div className="mb-16">
               <h2 className="text-3xl font-bold uppercase tracking-wide">Project Archive</h2>
            </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group relative flex flex-col h-full bg-background border border-border/50 hover:border-red-600 transition-all duration-500 overflow-hidden"
              >
                {/* Abstract Thumbnail Header */}
                <div className={`h-48 w-full relative overflow-hidden border-b border-border/50 ${project.pattern}`}>
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:16px_16px]" />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur border border-border px-2 py-1">
                        <span className="text-xs font-mono font-bold text-foreground">{project.id}</span>
                    </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-1 w-4 bg-red-600" />
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-red-600 transition-colors">
                        {project.category}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-2 text-foreground font-mono tracking-tight group-hover:text-red-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="text-xs font-mono text-muted-foreground mb-4 uppercase">
                    Client: {project.client}
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed flex-grow text-sm">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border border-border bg-muted/20 group-hover:border-red-600/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Link */}
                  <div className="mt-auto border-t border-border/50 pt-4 flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-foreground">View Project</span>
                    <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all">
                        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ULTIMATE CTA SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="w-full">
          
          <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white p-12 md:p-24 isolate border border-border/50 group">
            
            {/* Background Animations */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
            <div className="absolute -top-[200px] -right-[200px] w-[600px] h-[600px] bg-red-600/30 blur-[150px] pointer-events-none group-hover:bg-red-600/40 transition-colors duration-700" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-50" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
              
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                  </span>
                  <span className="text-sm font-medium tracking-wide">Capacity Available for Q4</span>
                </div>
                
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.95]">
                  Ready to deploy <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
                    your vision?
                  </span>
                </h2>
                <p className="text-xl text-neutral-400 max-w-lg">
                  We are ready to engineer your next breakthrough. Schedule a technical discovery call today.
                </p>
              </div>

              <div className="flex flex-col gap-4 w-full md:w-auto">
                <Button 
                  size="lg" 
                  className="h-20 px-12 text-xl bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)] hover:scale-105 transition-all duration-300"
                  asChild
                >
                  <a href="/contact">
                    <MessageSquare className="mr-3 w-6 h-6" />
                    Start Project
                  </a>
                </Button>
                
                <div className="flex items-center justify-center gap-6 text-sm text-neutral-500 font-mono mt-2">
                  <span>// RESPONSE_TIME: &lt; 2 HRS</span>
                </div>
              </div>
              
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;