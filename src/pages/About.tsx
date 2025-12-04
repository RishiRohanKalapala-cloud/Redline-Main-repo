import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Target, 
  Zap, 
  Award, 
  MoveRight, 
  Terminal, 
  Fingerprint, 
  Crosshair,
  MessageSquare,
  GitCommit,
  History,
  Users
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-red-900 selection:text-white border-x border-white/5 max-w-[1440px] mx-auto box-content shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)]">
      <Navbar />
      
      {/* 1. HERO SECTION: The Manifesto */}
      <section className="relative min-h-[85vh] flex flex-col justify-center pb-20 bg-background border-b border-border/50 overflow-hidden pt-24">
        {/* Technical Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        
        {/* Massive Watermark */}
        <div className="absolute bottom-0 right-[-5%] text-[25vw] font-bold leading-none text-foreground/5 pointer-events-none select-none tracking-tighter uppercase z-0">
          ORIGIN
        </div>

        {/* The "Red Line" Graphic - Continuous Vertical Line */}
        <div className="absolute left-8 md:left-[50%] top-0 bottom-0 w-px bg-red-600/20 z-0 hidden md:block">
          <div className="sticky top-1/2 w-2 h-2 -ml-1 bg-red-600 shadow-[0_0_15px_red]" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Left: Headline */}
            <div className="flex flex-col justify-center">
               <div className="inline-flex items-center gap-2 mb-8 font-mono text-xs text-red-600 tracking-[0.2em] uppercase">
                <Fingerprint className="w-4 h-4" />
                <span>// IDENTITY_VERIFIED</span>
              </div>

              <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-foreground leading-[0.85] mb-8 uppercase">
                Architects <br />
                of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                  Velocity
                </span>.
              </h1>
            </div>

            {/* Right: Narrative */}
            <div className="flex flex-col justify-center lg:pl-12 border-l border-red-600/20 lg:border-none">
               <div className="bg-background/80 backdrop-blur-sm p-8 border border-white/10 relative">
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-red-600" />
                  
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                    We exist to destroy the barrier between small business ambition and enterprise-grade execution.
                  </p>
                  <p className="mt-6 text-lg text-foreground font-medium">
                    We don't just build software. We engineer dominance.
                  </p>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MISSION: The "Code Red" Section */}
      <section className="bg-red-600 text-white relative overflow-hidden">
        {/* Abstract Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-shimmer pointer-events-none" />

        <div className="grid lg:grid-cols-12 min-h-[600px]">
           
           {/* Left: Typography Art */}
           <div className="lg:col-span-5 p-8 md:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/20">
              <div className="flex items-center gap-3 text-red-200">
                <Terminal className="w-5 h-5" />
                <span className="font-mono text-sm tracking-widest uppercase">Core Directive</span>
              </div>
              
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.8]">
                DEMOCRATIZE <br />
                <span className="opacity-30">POWER.</span>
              </h2>

              <div className="text-sm font-mono opacity-60">
                 EST. 2024 // GLOBAL_OPS
              </div>
           </div>

           {/* Right: The Pillars */}
           <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center">
              <div className="space-y-12">
                 <div className="text-2xl md:text-3xl font-light leading-relaxed opacity-90">
                    "Elite technology—advanced AI, cloud architecture, and high-performance mobile frameworks—should not be locked behind Fortune 500 budgets."
                 </div>

                 <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12 pt-8 border-t border-white/20">
                    {[
                      { title: "No Vendor Lock-in", desc: "You own the code. You own the IP. We build it, you keep it." },
                      { title: "Open Architecture", desc: "Built on battle-tested open source standards. No black boxes." },
                      { title: "Rapid Iteration", desc: "Ship fast. Break nothing. Scale endlessly." },
                      { title: "Day One Scale", desc: "Infrastructure ready for 1M+ users from the moment of launch." }
                    ].map((item, i) => (
                      <div key={i}>
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                           <span className="text-red-950 font-mono">0{i+1}</span> {item.title}
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
              </div>
           </div>
        </div>
      </section>

      {/* 3. HISTORY TIMELINE: "Commit History" */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative border-b border-border/50">
         <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-16 justify-center">
               <History className="w-5 h-5 text-red-600" />
               <h2 className="text-xl font-bold uppercase tracking-widest">Execution Log</h2>
            </div>

            <div className="relative border-l border-border/50 ml-4 md:ml-0 space-y-16">
               {[
                  { year: "2020", title: "Initialization", desc: "Redline founded by ex-Silicon Valley engineers with a mission to decentralize tech power." },
                  { year: "2021", title: "First Breakthrough", desc: "Deployed proprietary AI architecture for a logistics giant, reducing costs by 40%." },
                  { year: "2023", title: "Global Expansion", desc: "Opened operations in EMEA and APAC regions. Team scaled to 50+ engineers." },
                  { year: "2024", title: "The Next Era", desc: "Launching Redline V2. Focus shifts to generative AI and autonomous agents." }
               ].map((item, i) => (
                  <div key={i} className="relative pl-12 md:pl-24">
                     {/* Timeline Dot */}
                     <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 bg-background border border-red-600 rounded-full"></div>
                     <div className="absolute left-[-24px] top-0.5 hidden md:flex items-center justify-center w-6 h-6 bg-red-600/10 rounded-full">
                        <GitCommit className="w-3 h-3 text-red-600" />
                     </div>
                     
                     <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                        <span className="font-mono text-2xl font-bold text-red-600">{item.year}</span>
                        <div className="flex-1">
                           <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                           <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 4. OPERATING PRINCIPLES: The Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative border-b border-border/50">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <div className="font-mono text-xs text-red-600 mb-2">// PROTOCOLS</div>
              <h2 className="text-4xl font-bold uppercase tracking-wide text-foreground">Operating Principles</h2>
            </div>
            <div className="hidden md:block w-1/3 h-px bg-border/50" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/50 border border-border/50">
            {[
              { 
                id: "01", 
                icon: Target, 
                title: "Precision", 
                desc: "Code is craft. We don't guess; we measure, test, and validate every deploy against strict KPIs." 
              },
              { 
                id: "02", 
                icon: Zap, 
                title: "Velocity", 
                desc: "Speed is a feature. Our CI/CD pipelines ensure new features reach your users in hours, not weeks." 
              },
              { 
                id: "03", 
                icon: Users, 
                title: "Partnership", 
                desc: "We are not vendors. We are your fractional CTOs, technical co-founders, and strategic advisors." 
              },
              { 
                id: "04", 
                icon: Award, 
                title: "Excellence", 
                desc: "Good enough is a failure. We aim for 99.9% uptime, zero tech debt, and pixel-perfect UIs." 
              }
            ].map((item, i) => (
              <div key={i} className="group relative bg-background p-10 hover:bg-neutral-900 transition-colors duration-500 overflow-hidden">
                {/* Hover Number */}
                <div className="absolute -right-4 -bottom-8 text-8xl font-bold text-border/20 group-hover:text-red-600/10 transition-colors pointer-events-none select-none">
                  {item.id}
                </div>

                <div className="w-12 h-12 mb-8 bg-background border border-border flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-neutral-400 transition-colors">
                  {item.desc}
                </p>

                {/* Corner Accents */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
              </div>
            ))}
        </div>
      </section>

      {/* 5. METRICS HUD */}
      <section className="bg-background border-b border-border/50">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border/50">
            {[
              { label: "SHIPPED", value: "100+" },
              { label: "GROWTH", value: "300%" },
              { label: "MARKETS", value: "12" },
              { label: "UPTIME", value: "99.9%" }
            ].map((stat, i) => (
              <div key={i} className="group py-16 px-8 flex flex-col items-center justify-center text-center hover:bg-red-600 transition-colors duration-300">
                <div className="text-5xl md:text-6xl font-bold text-foreground group-hover:text-white mb-2 transition-colors font-mono tracking-tighter">
                  {stat.value}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-white/90 transition-colors">
                  <Crosshair className="w-3 h-3" /> {stat.label}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 6. ULTIMATE CTA SECTION (The Reactor) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
          <div className="relative overflow-hidden bg-black text-white p-12 md:p-24 isolate border border-border/50 group">
            
            {/* Background Animations */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
            <div className="absolute -top-[200px] -right-[200px] w-[600px] h-[600px] bg-red-600/30 blur-[150px] pointer-events-none group-hover:bg-red-600/40 transition-colors duration-700" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
              
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-white/10 bg-white/5 backdrop-blur-md">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                  </span>
                  <span className="text-sm font-medium tracking-wide">Deployment Ready</span>
                </div>
                
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.95]">
                  Let's engineer your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
                    Next Breakthrough.
                  </span>
                </h2>
                <p className="text-xl text-neutral-400 max-w-lg">
                  Stop settling for off-the-shelf solutions. Get infrastructure built for your specific scale, speed, and security needs.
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
                    Start Conversation
                  </a>
                </Button>
                
                <div className="flex items-center justify-center gap-6 text-sm text-neutral-500 font-mono mt-2">
                  <span>// RESPONSE_TIME: &lt; 2 HRS</span>
                </div>
              </div>
            </div>
          </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;