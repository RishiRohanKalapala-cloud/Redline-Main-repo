import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight, ChevronRight, Globe, Layers, Cpu, Activity } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[95vh] flex flex-col justify-between overflow-hidden bg-background border-b border-border/50 selection:bg-red-900 selection:text-white">
      
      {/* 1. BACKGROUND LAYERS */}
      {/* Technical Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* Massive Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
        <span className="text-[25vw] font-bold leading-none text-foreground/5 tracking-tighter uppercase whitespace-nowrap">
          REDLINE
        </span>
      </div>

      {/* Ambient Red Glow (Right Side) */}
      <div className="absolute top-1/2 -right-[10%] -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] pointer-events-none" />

      {/* Corner Technical Markers */}
      <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-red-600/50" />
      <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-red-600/50" />
      <div className="absolute bottom-24 left-8 w-4 h-4 border-b border-l border-red-600/50" />
      <div className="absolute bottom-24 right-8 w-4 h-4 border-b border-r border-red-600/50" />

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-grow flex items-center relative z-10 pt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 flex flex-col items-start text-left">
              
              {/* Technical Meta Header */}
              <div className="flex items-center gap-4 mb-8 font-mono text-xs text-red-600 tracking-widest uppercase">
                <span className="flex items-center gap-2">
                   <Activity className="w-3 h-3" /> SYSTEM_ONLINE
                </span>
                <span className="h-3 w-px bg-red-600/30" />
                <span>V.4.0.1</span>
              </div>

              {/* Main Headline with Outline Effect */}
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] mb-8 uppercase">
                <span className="text-red-600">Build</span> The <br />
                <span 
                  className="text-transparent bg-clip-text bg-gradient-to-b from-transparent to-transparent stroke-foreground" 
                  style={{ WebkitTextStroke: "1px rgba(128,128,128,0.5)", color: "transparent" }}
                    >
                        Unimaginable
                </span>
                <span className="text-red-600">.</span>
              </h1>
              
              {/* Subtext */}
              <div className="flex flex-col md:flex-row gap-8 items-start max-w-3xl">
                <div className="w-12 h-1 bg-red-600 mt-3 flex-shrink-0 hidden md:block" />
                <p className="text-xl text-muted-foreground leading-relaxed">
                  We engineer enterprise-grade AI, mobile, and web infrastructure specifically for high-growth businesses ready to dominate.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 mt-12 w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="h-16 px-10 text-lg bg-red-600 hover:bg-red-700 text-white rounded-none border-l-4 border-red-900 font-bold uppercase tracking-wider transition-all hover:pl-12"
                >
                  Start Project
                  <MoveRight className="ml-2 w-5 h-5" />
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-16 px-10 text-lg border-border bg-background/50 hover:bg-foreground hover:text-background rounded-none font-bold uppercase tracking-wider backdrop-blur-sm"
                >
                  Explore Portfolio
                </Button>
              </div>

            </div>

            {/* Right Column: Abstract Data Visual */}
            <div className="hidden lg:flex col-span-4 justify-end">
               <div className="relative p-8 border border-border/50 bg-background/30 backdrop-blur-md">
                  <div className="absolute top-0 left-0 w-2 h-2 bg-red-600" />
                  <div className="absolute top-0 right-0 w-2 h-2 bg-red-600" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 bg-red-600" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-red-600" />
                  
                  <div className="space-y-4 font-mono text-xs text-muted-foreground w-64">
                    <div className="flex justify-between border-b border-border/50 pb-2">
                        <span>CPU_LOAD</span>
                        <span className="text-red-600">34%</span>
                  </div>
                    <div className="flex justify-between border-b border-border/50 pb-2">
                        <span>MEMORY</span>
                        <span className="text-red-600">12GB</span>
                    </div>
                    <div className="flex justify-between border-b border-border/50 pb-2">
                        <span>NETWORK</span>
                        <span className="text-green-500">SECURE</span>
                            </div>
                    <div className="pt-2 text-foreground/50">
                        // INITIALIZING PROTOCOL...<br/>
                            // READY FOR DEPLOYMENT
                    </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. BOTTOM STATS BAR (Hud Style) */}
      <div className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border/50 border-x border-border/50">
            {[
              { label: "SHIPPED", value: "100+", icon: Layers },
              { label: "GROWTH", value: "300%", icon: ChevronRight },
              { label: "GLOBAL", value: "12 CNTRY", icon: Globe },
              { label: "UPTIME", value: "99.9%", icon: Cpu }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="group p-6 flex flex-col items-start transition-colors hover:bg-red-600 hover:text-white"
              >
                <div className="flex items-center gap-2 text-muted-foreground mb-2 group-hover:text-red-200 transition-colors font-mono text-xs">
                  <stat.icon className="w-3 h-3" />
                  <span className="uppercase tracking-widest">{stat.label}</span>
                </div>
                <div className="text-3xl lg:text-4xl font-bold tracking-tighter">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;