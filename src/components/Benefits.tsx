import { Check, Zap, Shield, TrendingUp, DollarSign, ArrowUpRight, Activity, Terminal } from "lucide-react";

const benefits = [
  {
    id: "01",
    icon: Zap,
    title: "High Velocity",
    description: "Rapid prototyping cycles that get your product to market 4x faster than traditional agencies."
  },
  {
    id: "02",
    icon: DollarSign,
    title: "Smart Capital",
    description: "Enterprise-grade architecture at small business prices. Zero compromise on code quality."
  },
  {
    id: "03",
    icon: Shield,
    title: "Battle Tested",
    description: "Infrastructure built on redundant systems designed to withstand massive scaling events."
  },
  {
    id: "04",
    icon: TrendingUp,
    title: "Market Dominance",
    description: "Technology that equips you with the same digital firepower as your Fortune 500 competitors."
  }
];

const Benefits = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden border-b border-border/50 selection:bg-red-900 selection:text-white">
      
      {/* 1. BACKGROUND LAYERS */}
      {/* Technical Grid (60px to match Hero/Services) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* Massive Watermark Text */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 text-right pointer-events-none select-none z-0 overflow-hidden">
        <span className="text-[20vw] font-bold leading-none text-foreground/5 tracking-tighter uppercase whitespace-nowrap opacity-50">
          POWER
        </span>
      </div>

      {/* Ambient Red Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN: The "Terminal" Promise */}
          <div className="lg:col-span-5 flex flex-col justify-center h-full pt-4 sticky top-24">
            
            <div className="flex items-center gap-3 mb-8 font-mono text-xs text-red-600 tracking-widest uppercase">
              <Terminal className="w-4 h-4" />
              <span>// SYSTEM_ADVANTAGES</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-8 tracking-tighter text-foreground leading-[0.95]">
              Why the ambitious <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                Choose Redline.
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10 border-l-2 border-red-600/30 pl-6">
              We level the playing field by democratizing access to elite engineering. We don't just build software; we build your competitive moat.
            </p>
            
            {/* Technical Checklist - Styled as Data Log */}
            <div className="bg-card/50 border border-border/50 p-6 backdrop-blur-sm">
              <div className="text-xs font-mono text-muted-foreground mb-4 border-b border-border/50 pb-2 flex justify-between">
                <span>PARAM_CHECK</span>
                <span className="text-green-500">PASS</span>
              </div>
              <div className="space-y-3">
                {[
                  "Zero Vendor Lock-in",
                  "Dedicated Technical Lead",
                  "Transparent & Flat Pricing",
                  "24/7 Infrastructure Monitor"
                ].map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 group"
                  >
                    <div className="font-mono text-red-600 text-sm">[✓]</div>
                    <span className="text-foreground/90 font-medium text-sm group-hover:text-red-600 transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <a href="/about" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-foreground hover:text-red-600 transition-colors group">
                Review Service Standards
                <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
          
          {/* RIGHT COLUMN: The "HUD" Grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="group relative flex flex-col justify-between min-h-[300px] bg-background border border-border/50 p-8 hover:border-red-600/50 transition-all duration-500 overflow-hidden"
                >
                  {/* Creative: Corner Brackets (HUD Style) */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-foreground/20 group-hover:border-red-600 transition-colors" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-foreground/20 group-hover:border-red-600 transition-colors" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-foreground/20 group-hover:border-red-600 transition-colors" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-foreground/20 group-hover:border-red-600 transition-colors" />
                  
                  {/* Hover Scanline Background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-10 h-10 bg-red-600/10 border border-red-600/20 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                        <benefit.icon className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                      <span className="font-mono text-4xl font-bold text-border/40 group-hover:text-red-600/20 transition-colors select-none">
                        {benefit.id}
                      </span>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-red-600 transition-colors tracking-tight">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4 group-hover:border-red-600/20 transition-colors">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-muted-foreground uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                     <Activity className="w-3 h-3 text-red-600 animate-pulse" />
                     Optimized
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Benefits;