import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Rocket, Calendar, MoveRight, Terminal, Zap, ChevronRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="relative w-full bg-background border-t border-b border-border/50 overflow-hidden selection:bg-red-900 selection:text-white">
      
      {/* 1. BACKGROUND: Technical Grid & Watermark */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* 2. MAIN CONTAINER */}
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-12 min-h-[650px]">
          
          {/* LEFT PANEL: The "Engine" (Copy & Status) */}
          <div className="lg:col-span-7 relative p-10 md:p-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border/50 bg-background/50 backdrop-blur-sm">
            
            {/* Top: Status Indicator */}
            <div className="flex items-center gap-4 text-xs font-mono text-red-600 tracking-widest uppercase mb-12">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              <span>System_Status: READY</span>
              <div className="hidden sm:block h-px w-16 bg-red-600/30" />
              <span className="text-muted-foreground hidden sm:block">AWAITING_INPUT</span>
            </div>

            {/* Middle: Massive Headline */}
            <div className="relative z-10">
              <h2 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-foreground leading-[0.85] mb-8">
                Ignite <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                  Velocity.
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed border-l-2 border-red-600 pl-6">
                Bridge the gap between ambition and execution. We build the infrastructure that powers tomorrow's market leaders.
              </p>
            </div>

            {/* Bottom: Technical Specs Grid */}
            <div className="grid grid-cols-2 gap-8 mt-16 font-mono text-xs text-muted-foreground border-t border-border/50 pt-8">
               <div>
                 <div className="text-foreground font-bold mb-1 flex items-center gap-2">
                    <Zap className="w-3 h-3 text-red-600" /> CAPACITY
                 </div>
                 <div>OPEN FOR Q4 '24</div>
               </div>
               <div>
                 <div className="text-foreground font-bold mb-1 flex items-center gap-2">
                    <Terminal className="w-3 h-3 text-red-600" /> RESPONSE
                 </div>
                 <div>&lt; 24 HOURS</div>
               </div>
            </div>
          </div>

          {/* RIGHT PANEL: The "Control Deck" (Interactive Actions) */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* ACTION 1: INITIALIZE (Dark/Tech Theme) */}
            <a href="/contact" className="group relative flex-1 flex flex-col justify-center p-10 md:p-12 border-b border-border/50 hover:bg-black hover:text-white transition-all duration-500 overflow-hidden cursor-pointer">
               {/* Hover Accent */}
               <div className="absolute top-0 right-0 w-2 h-full bg-red-600 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
               
               <div className="relative z-10 flex items-center justify-between gap-6">
                 <div>
                    <div className="font-mono text-xs text-red-600 mb-3 group-hover:text-red-400">01 // EXECUTE</div>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Initialize Project</h3>
                    <p className="text-muted-foreground text-sm group-hover:text-neutral-400">Begin technical discovery phase.</p>
                 </div>
                 <div className="w-14 h-14 rounded-full border border-border group-hover:border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 flex-shrink-0">
                    <Rocket className="w-6 h-6 transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                 </div>
               </div>
            </a>

            {/* ACTION 2: BRIEFING (Red/Bold Theme) */}
            <a href="/contact" className="group relative flex-1 flex flex-col justify-center p-10 md:p-12 bg-muted/20 hover:bg-red-600 hover:text-white transition-all duration-500 overflow-hidden cursor-pointer">
               {/* Hover Effect */}
               <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

               <div className="relative z-10 flex items-center justify-between gap-6">
                 <div>
                    <div className="font-mono text-xs text-muted-foreground mb-3 group-hover:text-red-200">02 // CONSULT</div>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Book Briefing</h3>
                    <p className="text-muted-foreground text-sm group-hover:text-red-100">Free strategic architecture review.</p>
                 </div>
                 <div className="w-14 h-14 rounded-full border border-border group-hover:border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-red-600 transition-all duration-500 flex-shrink-0">
                    <Calendar className="w-6 h-6 transform group-hover:rotate-12 transition-transform" />
                 </div>
               </div>
            </a>

            {/* ACTION 3: DIRECT LINE (Minimal) */}
             <a href="mailto:hello@redline.co" className="group relative py-8 px-10 md:px-12 flex items-center justify-between hover:bg-muted transition-colors bg-background">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="font-mono text-sm text-foreground group-hover:font-bold transition-all">hello@redline.co</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-red-600 transition-colors">
                    Direct Line <ChevronRight className="w-4 h-4" />
                </div>
             </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;