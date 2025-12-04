import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Code, Terminal, Database, FileText, Video, Book, Download, Hash } from "lucide-react";
import { Link } from "react-router-dom";

const toolsCategories = [
  {
    id: "01",
    title: "Documentation",
    description: "Comprehensive guides & API references.",
    icon: BookOpen,
    meta: "50+ FILES",
  },
  {
    id: "02",
    title: "Code Templates",
    description: "Production-ready boilerplates.",
    icon: Code,
    meta: "30+ REPOS",
  },
  {
    id: "03",
    title: "CLI Tools",
    description: "Workflow automation utilities.",
    icon: Terminal,
    meta: "15+ BINARIES",
  },
  {
    id: "04",
    title: "SQL Schemas",
    description: "Optimized database patterns.",
    icon: Database,
    meta: "25+ MODELS",
  }
];

const ToolsAndResources = () => {
  return (
    <section className="bg-background relative border-b border-border/50 selection:bg-red-900 selection:text-white overflow-hidden">
      
      {/* 1. SECTION HEADER (Compact) */}
      <div className="max-w-[1440px] mx-auto pt-20 pb-8 px-6 lg:px-8 border-x border-border/50 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <div className="flex items-center gap-2 text-red-600 font-mono text-xs tracking-widest uppercase mb-2">
               <Hash className="w-3 h-3" />
               <span>Resource_Library_Index</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">Arsenal</span>.
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:block h-px w-24 bg-red-600/50" />
             <p className="text-sm text-muted-foreground font-mono max-w-xs text-right md:text-left">
               // ACCESS LEVEL: UNRESTRICTED <br/>
               // EQUIP YOUR WORKFLOW
             </p>
          </div>
        </div>
      </div>

      {/* 2. THE ZERO-GAP GRID */}
      <div className="max-w-[1440px] mx-auto border-x border-t border-border/50 bg-background relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {toolsCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={category.id}
                className="group relative border-r border-b border-border/50 p-8 h-[320px] flex flex-col justify-between overflow-hidden hover:bg-neutral-900/30 transition-colors duration-300"
              >
                {/* Background Watermark Icon */}
                <Icon className="absolute -bottom-4 -right-4 w-40 h-40 text-foreground/5 group-hover:text-red-600/10 transition-colors duration-500 rotate-[-10deg] pointer-events-none" />
                
                {/* Hover Scanline */}
                <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 ease-in-out pointer-events-none" />

                {/* Top: ID & Meta */}
                <div className="flex justify-between items-start relative z-10">
                   <span className="font-mono text-xs text-red-600 border border-red-600/30 px-2 py-1 bg-red-600/5">
                     ID_{category.id}
                   </span>
                   <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                     {category.meta}
                   </span>
                </div>

                {/* Bottom: Content & Action */}
                <div className="relative z-10">
                   <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-red-600 transition-colors">
                     {category.title}
                   </h3>
                   <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-[80%]">
                     {category.description}
                   </p>
                   
                   <Link to="/tools" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground group-hover:text-red-600 transition-colors">
                     Access Files <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </Link>
                </div>

                {/* Corner Markers */}
                <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-transparent group-hover:border-red-600 transition-colors" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-transparent group-hover:border-red-600 transition-colors" />
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DATA STREAM BAR (Ticker) */}
      <div className="max-w-[1440px] mx-auto border-x border-b border-border/50 bg-black overflow-hidden relative z-10">
         <div className="flex py-3 animate-infinite-scroll whitespace-nowrap">
            {[...Array(10)].map((_, i) => (
               <div key={i} className="flex items-center gap-12 mx-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">
                  <span className="flex items-center gap-2 text-white">
                     <Video className="w-3 h-3 text-red-600" /> TUTORIALS_LOADED
                  </span>
                  <span className="flex items-center gap-2 text-white">
                     <FileText className="w-3 h-3 text-red-600" /> GUIDES_SYNCED
                  </span>
                  <span className="flex items-center gap-2 text-white">
                     <Download className="w-3 h-3 text-red-600" /> ASSETS_READY
                  </span>
               </div>
            ))}
         </div>
      </div>

      {/* 4. CTA (Integrated) */}
      <div className="max-w-[1440px] mx-auto border-x border-b border-border/50 bg-background p-12 flex justify-center relative z-10">
         <Link to="/tools">
            <Button 
              size="lg" 
              className="group h-14 px-10 bg-white text-black hover:bg-red-600 hover:text-white rounded-none font-bold uppercase tracking-wider transition-all duration-300"
            >
              Enter Library
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
         </Link>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ToolsAndResources;