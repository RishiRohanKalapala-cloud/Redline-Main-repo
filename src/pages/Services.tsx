import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Code, 
  Rocket, 
  MoveRight, 
  GitBranch, 
  Terminal,
  MessageSquare,
  Database,
  Cpu,
  Globe,
  Layers,
  Activity
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      id: "01",
      title: "AI Infrastructure",
      subtitle: "Machine Learning & Automation",
      description: "We build custom neural networks and predictive models that integrate seamlessly into your existing stack. Turn raw data into actionable intelligence.",
      features: ["LLM Integration", "Computer Vision", "Predictive Analytics", "Automated Workflows"],
    },
    {
      id: "02",
      title: "Mobile Engineering",
      subtitle: "iOS, Android & React Native",
      description: "Native-performance applications engineered for scale. We focus on sub-100ms load times, offline-first architectures, and fluid animations.",
      features: ["Cross-Platform Core", "Native Modules", "Real-time Sync", "App Store Strategy"],
    },
    {
      id: "03",
      title: "Web Architecture",
      subtitle: "Next.js & Enterprise React",
      description: "Beyond simple websites. We engineer complex web platforms, SAAS dashboards, and progressive web apps capable of handling millions of requests.",
      features: ["Server-Side Rendering", "Edge Computing", "Micro-frontends", "Headless CMS"],
    },
    {
      id: "04",
      title: "Digital Transformation",
      subtitle: "Consulting & Strategy",
      description: "We audit your current infrastructure, identify bottlenecks, and architect a roadmap to modernize your legacy systems for the cloud era.",
      features: ["Cloud Migration", "Security Audits", "Tech Stack Selection", "Scalability Planning"],
    }
  ];

  const techStack = [
    "React", "TypeScript", "Python", "TensorFlow", "Node.js", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Next.js", "Swift", "Kotlin"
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
          SYSTEM
        </div>

        {/* The "Red Line" Graphic - Continuous Vertical Line */}
        <div className="absolute left-8 md:left-[50%] top-0 bottom-0 w-px bg-red-600/20 z-0 hidden md:block">
          <div className="sticky top-1/2 w-2 h-2 -ml-1 bg-red-600 shadow-[0_0_15px_red]" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Meta Data Bar */}
          <div className="flex justify-between items-end border-b border-red-600 mb-12 pb-4">
             <div className="flex flex-col">
                <span className="font-mono text-xs text-red-600 mb-1"> // CAPABILITIES_LOG</span>
                <span className="font-bold text-sm tracking-widest uppercase">Redline Engineering</span>
             </div>
             <div className="hidden md:flex gap-8 text-right font-mono text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                   <Database className="w-3 h-3 text-red-600" /> DATA_PIPELINES
                </div>
                <div className="flex items-center gap-2">
                   <Cpu className="w-3 h-3 text-red-600" /> NEURAL_NETS
                </div>
                <div className="flex items-center gap-2">
                   <Globe className="w-3 h-3 text-red-600" /> GLOBAL_EDGE
                </div>
             </div>
          </div>

          {/* Main Typographic Headline */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] uppercase">
                Maximum <br />
                <span className="outline-text text-transparent bg-clip-text bg-gradient-to-b from-transparent to-transparent stroke-foreground" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>
                  Velocity
                </span>
                <span className="text-red-600">.</span>
              </h1>
            </div>
            
            {/* Floating Description Block */}
            <div className="flex flex-col justify-end pb-4">
              <div className="max-w-md bg-background/80 backdrop-blur-sm border-l-2 border-red-600 pl-6 py-2">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We engineer bespoke, high-performance digital infrastructure designed to scale with your ambition.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. TECH STACK TICKER */}
      <div className="border-b border-border/50 bg-background overflow-hidden py-6">
        <div className="w-full px-4 flex items-center gap-8">
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex-shrink-0 pl-2 md:pl-4">
            Powered By:
          </span>
          <div className="flex gap-8 overflow-hidden mask-gradient w-full">
            <div className="flex gap-8 animate-scroll whitespace-nowrap">
              {[...techStack, ...techStack].map((tech, i) => (
                <span key={i} className="text-sm font-mono font-medium text-foreground/60 uppercase">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAIN SERVICES GRID */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        
        <div className="w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <div 
                key={index}
                className="group relative flex flex-col justify-between h-full bg-card border border-border/50 p-12 hover:border-red-600 transition-colors duration-500"
              >
                {/* Technical Corner Markers */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Big Number ID Only (No Icon) */}
                  <div className="flex items-start justify-between mb-10 border-b border-border/50 pb-8">
                     <span className="text-8xl font-bold text-border/40 group-hover:text-red-600 transition-colors duration-500 font-mono tracking-tighter leading-none">
                      {service.id}
                    </span>
                    <div className="hidden group-hover:block animate-fade-in">
                        <MoveRight className="w-12 h-12 text-red-600" />
                    </div>
                  </div>
                  
                  <h3 className="text-4xl font-bold mb-3 text-foreground tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm font-mono text-red-600 mb-8 uppercase tracking-wider">
                    {service.subtitle}
                  </p>
                  
                  <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground border border-border bg-background/50 group-hover:border-red-600/30 group-hover:text-foreground transition-colors"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <a href="/contact" className="inline-flex items-center text-sm font-bold text-foreground group-hover:text-red-600 transition-colors uppercase tracking-wider group/link">
                    Configure Project
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS PIPELINE */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 border-t border-b border-border/50 bg-background/50 relative">
        <div className="w-full relative z-10">
          <div className="mb-20">
            <h2 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight text-foreground">
              Execution Pipeline
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A linear, battle-tested methodology designed to mitigate risk and ensure on-time delivery.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-dashed border-t border-dashed border-border z-0" />

            {[
              { 
                step: "01", 
                title: "Discovery", 
                icon: Terminal,
                desc: "Requirements gathering, technical feasibility audit, and architectural blueprinting." 
              },
              { 
                step: "02", 
                title: "Engineering", 
                icon: Code,
                desc: "Agile development sprints with bi-weekly deliverables and continuous integration." 
              },
              { 
                step: "03", 
                title: "Validation", 
                icon: GitBranch,
                desc: "Rigorous QA testing, security penetration testing, and performance optimization." 
              },
              { 
                step: "04", 
                title: "Deployment", 
                icon: Rocket,
                desc: "Production release, CI/CD pipeline handover, and post-launch monitoring." 
              }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-background p-6 border border-border/50 hover:border-red-600 transition-colors group">
                 {/* Step Marker */}
                <div className="w-16 h-16 bg-background border border-border group-hover:border-red-600 group-hover:text-red-600 flex items-center justify-center mb-6 transition-colors">
                  <item.icon className="w-8 h-8" />
                </div>
                
                <div className="text-sm font-mono font-bold text-red-600 mb-2">PHASE {item.step}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CAPABILITIES GRID (Red Headings) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative">
        <div className="w-full">
          <div className="bg-foreground text-background p-12 md:p-20 relative overflow-hidden">
            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neutral-800 rounded-full blur-[100px] opacity-20 pointer-events-none" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                  Why the world's most ambitious brands build with Redline.
                </h2>
                <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                  We don't outsource. We don't cut corners. We treat your code as if our own reputation depends on it—because it does.
                </p>
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-6 text-lg font-semibold"
                >
                  Schedule Technical Review
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { title: "Bank-Grade Security", desc: "SOC2 Compliant practices & encrypted data at rest." },
                  { title: "99.9% Uptime", desc: "Redundant server architecture and auto-scaling." },
                  { title: "Clean Code", desc: "Strict linting, typing, and documentation standards." },
                  { title: "IP Ownership", desc: "You own 100% of the code. No licensing fees." }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="w-8 h-1 bg-red-600 mb-4" />
                    <h3 className="text-red-500 font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-neutral-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ULTIMATE CTA SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="w-full">
          
          <div className="relative overflow-hidden bg-black text-white p-12 md:p-24 isolate border border-border/50 group">
            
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
                  className="h-20 px-12 text-xl bg-red-600 hover:bg-red-700 text-white rounded-none font-bold shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)] hover:scale-105 transition-all duration-300"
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

export default Services;