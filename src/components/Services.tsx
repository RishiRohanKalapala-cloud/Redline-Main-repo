import { ArrowRight, MoveRight, Terminal, Activity, Cpu } from "lucide-react";

const services = [
  {
    id: "01",
    title: "AI Infrastructure",
    description: "Custom neural networks and predictive models integrated into your existing stack.",
    features: ["Machine Learning", "NLP", "Predictive Analytics"]
  },
  {
    id: "02",
    title: "Mobile Ecosystems",
    description: "Native-performance applications engineered for scale with offline-first architecture.",
    features: ["iOS & Android", "React Native", "Real-time Sync"]
  },
  {
    id: "03",
    title: "Web Architecture",
    description: "Complex web platforms and SAAS dashboards capable of handling millions of requests.",
    features: ["Next.js", "Edge Computing", "Headless CMS"]
  }
];

const Services = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden border-b border-border/50 selection:bg-red-900 selection:text-white">
      
      {/* 1. HERO-MATCHING BACKGROUND */}
      {/* Technical Grid (Matches Hero 60px) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* Massive Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
        <span className="text-[20vw] font-bold leading-none text-foreground/5 tracking-tighter uppercase whitespace-nowrap">
          MODULES
        </span>
      </div>

      {/* Ambient Red Glow (Left Side to balance Hero's Right) */}
      <div className="absolute bottom-0 -left-[10%] w-[800px] h-[600px] bg-red-600/5 blur-[120px] pointer-events-none" />


      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* 2. SCHEMATIC HEADER */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 border-b border-border/50 pb-8 relative">
          {/* Decorative Connecting Line */}
          <div className="absolute -left-8 top-0 bottom-0 w-px bg-border/50 hidden lg:block">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-red-600" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-border" />
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6 font-mono text-xs text-red-600 tracking-widest uppercase">
              <Terminal className="w-4 h-4" />
              <span>// SYSTEM_CAPABILITIES_MANIFEST</span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tighter text-foreground leading-[0.9]">
              Core <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                Competencies.
              </span>
            </h2>
          </div>

          <div className="hidden md:flex flex-col items-end text-right font-mono text-xs text-muted-foreground mt-8 md:mt-0">
            <div className="flex items-center gap-2 mb-1">
              STATUS: <span className="text-green-500">ONLINE</span> <Activity className="w-3 h-3 text-green-500" />
            </div>
            <div>ARCH: ENTERPRISE_GRADE</div>
          </div>
        </div>
        
        {/* 3. MODULAR GRID */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative flex flex-col justify-between h-full bg-background/50 border border-border/50 p-8 lg:p-10 overflow-hidden hover:border-red-600/50 transition-all duration-500"
            >
              {/* Creative: Hover Scanline Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />
              
              {/* Creative: Corner Brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-border group-hover:border-red-600 transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-border group-hover:border-red-600 transition-colors" />

              <div>
                {/* Header: ID & Icon */}
                <div className="flex justify-between items-start mb-8">
                  <span className="font-mono text-sm text-red-600 border border-red-600/30 bg-red-600/5 px-2 py-1">
                    MOD_{service.id}
                  </span>
                  <Cpu className="w-6 h-6 text-muted-foreground group-hover:text-red-600 transition-colors" />
                </div>
                
                {/* Content */}
                <h3 className="text-3xl font-bold mb-4 text-foreground group-hover:text-red-600 transition-colors duration-300 tracking-tight">
                  {service.title}
                </h3>
                
                <div className="w-12 h-1 bg-border group-hover:bg-red-600 transition-colors duration-500 mb-6" />

                <p className="text-muted-foreground mb-10 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              
              {/* Footer: Tech Stack Pills & CTA */}
              <div className="relative z-10">
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground border-b border-border group-hover:text-foreground transition-colors"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <a href="/services" className="flex items-center justify-between w-full p-4 border border-border bg-background/50 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all duration-300">
                  <span className="text-xs font-bold uppercase tracking-widest">Initialize</span>
                  <MoveRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;