import { Star, TrendingUp, Award, CheckCircle2, Activity, Globe, Shield, Server } from "lucide-react";

const SocialProof = () => {
  const stats = [
    { label: "OPERATIONS_COMPLETED", value: "100+", sub: "Projects Shipped", icon: CheckCircle2 },
    { label: "CLIENT_RETENTION", value: "98%", sub: "Satisfaction Rate", icon: Star },
    { label: "SYSTEM_UPTIME", value: "99.9%", sub: "Guaranteed SLA", icon: TrendingUp },
    { label: "GLOBAL_NODES", value: "50+", sub: "Active Markets", icon: Globe },
  ];

  const companies = [
    "TECH_CORP", "INNOVATE_LABS", "SCALE_UP_INC", "DATA_FLOW_SYS", "CLOUD_SYNC", "NEXT_GEN_AI", "CYBER_DYNE", "OMEGA_CORP", "VORTEX_SYSTEMS", "PRIME_LOGIC"
  ];

  const awards = [
    { title: "Top AI Agency 2024", org: "TechAwards" },
    { title: "Enterprise Excellence", org: "Digital Leaders" },
    { title: "Best Mobile Solution", org: "Innovation Summit" }
  ];

  return (
    <section className="bg-background border-b border-border/50 relative overflow-hidden select-none">
      
      {/* 1. INFINITE ALLIANCE STREAM (The Carousel) */}
      <div className="w-full bg-red-600 py-4 overflow-hidden relative z-20 border-y border-red-700">
        
        {/* Gradient Masks for fade effect */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-red-600 to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-red-600 to-transparent z-10" />
        
        {/* The Sliding Container */}
        <div className="flex w-max">
          {/* First Set of Items */}
          <div className="flex animate-infinite-scroll items-center">
            {companies.map((company, i) => (
              <div key={`a-${i}`} className="flex items-center px-8 opacity-80 hover:opacity-100 transition-opacity">
                <Shield className="w-4 h-4 mr-3 text-red-950" />
                <span className="font-mono text-sm font-bold text-white tracking-widest uppercase">
                  {company}
                </span>
              </div>
            ))}
          </div>
          {/* Second Set (Duplicate) for seamless loop */}
          <div className="flex animate-infinite-scroll items-center" aria-hidden="true">
            {companies.map((company, i) => (
              <div key={`b-${i}`} className="flex items-center px-8 opacity-80 hover:opacity-100 transition-opacity">
                <Shield className="w-4 h-4 mr-3 text-red-950" />
                <span className="font-mono text-sm font-bold text-white tracking-widest uppercase">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MAIN TELEMETRY GRID */}
      <div className="max-w-[1440px] mx-auto border-x border-border/50">
        {/* Background Grid for this specific section */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border/50 bg-background/50 backdrop-blur-sm relative z-10">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group p-10 flex flex-col justify-between hover:bg-card/50 transition-colors duration-300 relative overflow-hidden"
            >
              {/* Hover Scanline Animation */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/5 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 pointer-events-none" />

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                   <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                     {stat.label}
                   </div>
                </div>
                <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-red-600 transition-colors" />
              </div>

              <div>
                <div className="text-5xl font-bold text-foreground tracking-tighter mb-2 font-mono">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-3 h-3 text-green-500 animate-pulse" />
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. SYSTEM CERTIFICATIONS BAR */}
        <div className="border-t border-border/50 bg-muted/20 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-3 px-4">
            <Server className="w-4 h-4 text-red-600" />
            <span className="text-xs font-mono text-foreground uppercase tracking-widest">
              // SYSTEM_CERTIFICATIONS_LOG
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 px-4">
            {awards.map((award, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground group cursor-default">
                <Award className="w-4 h-4 text-border group-hover:text-red-600 transition-colors" />
                <span className="font-bold text-foreground">{award.title}</span>
                <span className="opacity-50 text-xs font-mono border-l border-border pl-3">REC: {award.org}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CSS For Infinite Scroll Animation */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default SocialProof;