import Footer from "@/components/Footer";
import { 
  Award, FolderGit2, Lightbulb, Rss, Binary, Code2, Briefcase, StickyNote, 
  FileText, Book, Map, GraduationCap, Calendar, ClipboardList, School, 
  LayoutTemplate, Bot, Search, Server, Activity, HardDrive, Cpu, Wifi, 
  Terminal, Home, ChevronRight, Database, Command, Zap, ShieldCheck,
  Disc, Share2, MousePointer2, Layers, Hash, Code, Eye, Globe, Lock, Clock,
  CheckCircle2, Star, TrendingUp, Shield
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- Configuration Data ---
export const resources = [
  { title: "Certificates", desc: "Credentials & Auth Keys", icon: Award, id: "CRT_01", size: "2.4GB", type: "SECURE", path: "/tools/certificates" },
  { title: "Projects", desc: "Source Code Repositories", icon: FolderGit2, id: "PRJ_02", size: "14TB", type: "PUBLIC", path: "/tools/projects" },
  { title: "Ideas", desc: "Raw Concept Data", icon: Lightbulb, id: "IDE_03", size: "840MB", type: "LOCAL", path: "/tools/ideas" },
  { title: "Blogs", desc: "Knowledge Logs", icon: Rss, id: "BLG_04", size: "1.2GB", type: "PUBLIC", path: "/tools/blogs" },
  { title: "DSA", desc: "Algorithm Optimization", icon: Binary, id: "DSA_05", size: "500MB", type: "CORE", path: "/tools/dsa" },
  { title: "Challenges", desc: "Combat Simulations", icon: Code2, id: "CHL_06", size: "450MB", type: "TRAINING", path: "/tools/challenges" },
  { title: "Internships", desc: "Career Protocols", icon: Briefcase, id: "INT_07", size: "120MB", type: "EXTERNAL", path: "/tools/internships" },
  { title: "Notes", desc: "Encrypted Memos", icon: StickyNote, id: "NTS_08", size: "60MB", type: "PRIVATE", path: "/tools/notes" },
  { title: "Documents", desc: "System Manuals", icon: FileText, id: "DOC_09", size: "300MB", type: "STATIC", path: "/tools/documents" },
  { title: "Theories", desc: "Fundamental Physics", icon: Book, id: "THY_10", size: "1.5GB", type: "CORE", path: "/tools/theories" },
  { title: "Roadmaps", desc: "Navigation Paths", icon: Map, id: "MAP_11", size: "25MB", type: "GUIDE", path: "/tools/roadmaps" },
  { title: "Research", desc: "Academic Archives", icon: GraduationCap, id: "STU_12", size: "8TB", type: "ARCHIVE", path: "/tools/research" },
  { title: "Events", desc: "Temporal Markers", icon: Calendar, id: "EVT_13", size: "LIVE_FEED", type: "SYNC", path: "/tools/events" },
  { title: "Assignments", desc: "Task Executables", icon: ClipboardList, id: "ASN_14", size: "200MB", type: "BATCH", path: "/tools/assignments" },
  { title: "Campus", desc: "Network Hub Nodes", icon: School, id: "CAM_15", size: "4GB", type: "SHARED", path: "/tools/campus" },
  { title: "Templates", desc: "UI Scaffolding", icon: LayoutTemplate, id: "TMP_16", size: "900MB", type: "ASSET", path: "/tools/templates" },
  { title: "AI Core", desc: "Neural Networks", icon: Bot, id: "AI_DEV", size: "UNBOUND", type: "ADMIN", path: "/tools/ai-core" },
];

const levels = [
  { lvl: "01", title: "Foundation", role: "JUNIOR_ENG", desc: "Syntax mastery, Git workflows, debugging protocols.", status: "CLEARED" },
  { lvl: "02", title: "Builder", role: "PRODUCT_ENG", desc: "Feature ownership, unit testing, module architecture.", status: "ACTIVE" },
  { lvl: "03", title: "Architect", role: "SYSTEM_DSGN", desc: "Scalability patterns, latency mgmt, trade-off analysis.", status: "LOCKED" },
  { lvl: "04", title: "Operator", role: "LEAD_ENG", desc: "Team orchestration, reliability engineering, strategy.", status: "LOCKED" },
];

const agents = [
  { id: "AG_01", name: "Code Reviewer", icon: Code, status: "ONLINE", color: "text-green-500", task: "Scanning PRs..." },
  { id: "AG_02", name: "Incident Response", icon: Zap, status: "STANDBY", color: "text-yellow-500", task: "Monitoring Logs" },
  { id: "AG_03", name: "Env Provisioner", icon: Server, status: "DEPLOYING", color: "text-blue-500", task: "Building Container" },
  { id: "AG_04", name: "Knowledge Graph", icon: Eye, status: "LEARNING", color: "text-purple-500", task: "Indexing Wiki" },
];

const socialStats = [
  { label: "OPERATIONS_EXECUTED", value: "84M+", sub: "Total Requests", icon: CheckCircle2 },
  { label: "DATA_INTEGRITY", value: "99.9%", sub: "Retention Rate", icon: Star },
  { label: "SYSTEM_UPTIME", value: "100%", sub: "Since Reboot", icon: TrendingUp },
  { label: "ACTIVE_NODES", value: "512", sub: "Global Instances", icon: Globe },
];

const partnerNodes = [
  "AWS_WEST_1", "AZURE_CORE", "GCP_NET", "CLOUDFLARE", "VERCEL_EDGE", "SUPABASE_DB", "OPENAI_API", "ANTHROPIC", "STRIPE_GW", "MONGO_ATLAS"
];

const certifications = [
  { title: "ISO 27001 Certified", org: "Security Standard" },
  { title: "SOC 2 Type II", org: "Compliance Audit" },
  { title: "GDPR Compliant", org: "Data Protection" }
];

// --- Visual Components ---

const SectionHeader = ({ title, meta }: { title: string, meta: string }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center gap-2 mb-2">
       <div className="w-2 h-2 bg-red-600 animate-pulse" />
       <span className="font-mono text-[10px] text-red-600 tracking-[0.2em] uppercase">System_Module</span>
    </div>
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">{title}</h2>
      <span className="hidden md:block font-mono text-xs text-neutral-600 tracking-widest uppercase mb-1">
         // {meta}
      </span>
    </div>
  </div>
);

// High-fidelity background with CRT Scanline
const GridBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0">
    <div className="absolute inset-0 bg-[#020202]" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#202020_1px,transparent_1px),linear-gradient(to_bottom,#202020_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-900/10 blur-[100px] rounded-full" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[size:100%_2px,3px_100%] pointer-events-none mix-blend-overlay" />
  </div>
);

const Datacenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const navigate = useNavigate();

  const filteredResources = resources.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen font-sans selection:bg-red-600 selection:text-black flex flex-col relative text-neutral-300 overflow-x-hidden">
      <GridBackground />

      {/* --- 1. HEADER --- */}
      <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-white/10 h-14 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-500">
          <a href="/" className="flex items-center gap-2 group hover:text-white transition-colors cursor-pointer">
            <Home className="w-3.5 h-3.5 group-hover:text-red-600 transition-colors" />
            <span className="group-hover:underline underline-offset-4 decoration-red-600">HOME</span>
          </a>
          <ChevronRight className="w-3 h-3 text-red-600" />
          <span className="text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">
            DATACENTER_V2
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-neutral-600">
           <span className="flex items-center gap-2">
             <Server className="w-3 h-3 text-red-600 animate-pulse" />
             <span className="text-white">SYS_ONLINE</span>
           </span>
        </div>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <section className="relative w-full pt-20 pb-16 px-6 md:px-12 border-b border-white/10 z-10 bg-black/20">
        <div className="max-w-[1600px] mx-auto">
          {/* Top Metadata */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-l-2 border-red-600 pl-4 gap-6">
             <div>
                <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.85]">
                   Data<span className="text-transparent bg-clip-text bg-gradient-to-b from-neutral-500 to-neutral-900">base</span>
                </h1>
                <p className="mt-4 text-neutral-500 font-mono text-xs md:text-sm tracking-wider max-w-lg leading-relaxed">
                   ACCESSING CENTRAL REPOSITORY. PROTOCOL 74-ALPHA.
                   <br /> <span className="text-red-600">AUTHORIZED PERSONNEL ONLY.</span>
                </p>
             </div>
             {/* Server Stats */}
             <div className="hidden lg:flex gap-12 font-mono text-[10px] text-neutral-600 bg-white/5 p-4 border border-white/10 backdrop-blur-sm">
                <div className="flex flex-col items-end gap-1">
                   <span className="text-red-500">UPTIME</span>
                   <span className="text-white text-xl font-bold">99.9%</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="text-red-500">LATENCY</span>
                   <span className="text-white text-xl font-bold">12ms</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="text-red-500">NODES</span>
                   <span className="text-white text-xl font-bold">{resources.length}</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- 3. SOCIAL PROOF (INFINITE SCROLL) --- */}
      <section className="bg-black border-b border-white/10 relative overflow-hidden select-none z-20">
        {/* Infinite Scroll - FIX APPLIED VIA TAILWIND CONFIG */}
        <div className="w-full bg-red-600 py-4 overflow-hidden relative z-20 border-y border-red-700">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-red-600 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-red-600 to-transparent z-10" />
          <div className="flex w-max">
            {/* The element below needs the animation defined in tailwind.config.js */}
            <div className="flex animate-infinite-scroll items-center">
              {partnerNodes.map((company, i) => (
                <div key={`a-${i}`} className="flex items-center px-8 opacity-80 hover:opacity-100 transition-opacity">
                  <Shield className="w-4 h-4 mr-3 text-red-950" />
                  <span className="font-mono text-sm font-bold text-white tracking-widest uppercase">{company}</span>
                </div>
              ))}
            </div>
            {/* This duplicate block makes the scroll seamless */}
            <div className="flex animate-infinite-scroll items-center" aria-hidden="true">
              {partnerNodes.map((company, i) => (
                <div key={`b-${i}`} className="flex items-center px-8 opacity-80 hover:opacity-100 transition-opacity">
                  <Shield className="w-4 h-4 mr-3 text-red-950" />
                  <span className="font-mono text-sm font-bold text-white tracking-widest uppercase">{company}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Telemetry Grid */}
        <div className="max-w-[1600px] mx-auto border-x border-white/10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-black/50 backdrop-blur-sm relative z-10">
            {socialStats.map((stat, index) => (
              <div key={index} className="group p-10 flex flex-col justify-between hover:bg-white/5 transition-colors duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/10 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 pointer-events-none" />
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                     <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                  <stat.icon className="w-5 h-5 text-neutral-600 group-hover:text-red-600 transition-colors" />
                </div>
                <div>
                  <div className="text-4xl xl:text-5xl font-bold text-white tracking-tighter mb-2 font-mono">{stat.value}</div>
                  <div className="text-xs text-neutral-500 font-bold uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-3 h-3 text-green-500 animate-pulse" /> {stat.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="border-t border-white/10 bg-neutral-900/20 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-3 px-4">
              <Server className="w-4 h-4 text-red-600" />
              <span className="text-xs font-mono text-white uppercase tracking-widest">// SYSTEM_CERTIFICATIONS_LOG</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 px-4">
              {certifications.map((award, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-neutral-500 group cursor-default">
                  <Award className="w-4 h-4 text-neutral-700 group-hover:text-red-600 transition-colors" />
                  <span className="font-bold text-neutral-300">{award.title}</span>
                  <span className="opacity-50 text-xs font-mono border-l border-neutral-700 pl-3">ORG: {award.org}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. ENGINEERING LEVELS --- */}
      <section className="w-full py-20 px-6 md:px-12 bg-black border-b border-white/10 z-10">
         <div className="max-w-[1600px] mx-auto">
            <div className="flex items-end justify-between border-b border-white/10 pb-6 mb-12">
               <SectionHeader title="Engineering Protocols" meta="CLEARANCE_LEVELS" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
               {levels.map((level, i) => (
                  <div key={i} className="group relative bg-[#080808] border border-white/10 p-8 hover:bg-neutral-900 transition-all duration-300">
                     <div className="absolute top-0 right-0 p-4">
                        <span className={`text-[10px] font-mono px-2 py-1 border ${level.status === 'CLEARED' ? 'border-green-900 text-green-500 bg-green-900/10' : 'border-white/10 text-neutral-600'}`}>
                           {level.status}
                        </span>
                     </div>
                     <div className="mb-6 font-mono text-4xl font-bold text-white/10 group-hover:text-red-900/20 transition-colors select-none">{level.lvl}</div>
                     <h3 className="text-xl font-bold text-white mb-1 uppercase">{level.title}</h3>
                     <div className="text-[10px] font-mono text-red-600 tracking-widest uppercase mb-4">{level.role}</div>
                     <p className="text-sm text-neutral-500 leading-relaxed font-mono border-t border-white/10 pt-4 group-hover:border-red-900/30">
                        &gt; {level.desc}
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- 5. AI AGENTS --- */}
      <section className="w-full py-20 px-6 md:px-12 border-b border-white/10 z-10 bg-[#050505]">
         <div className="max-w-[1600px] mx-auto">
            <div className="flex items-end justify-between border-b border-white/10 pb-6 mb-12">
               <SectionHeader title="Active Daemons" meta="AI_OPERATORS" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {agents.map((agent, i) => (
                  <div key={i} className="bg-black border border-white/10 p-1 flex items-center gap-0 group hover:border-white/30 transition-all">
                     <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center border-r border-white/10 group-hover:bg-neutral-800 transition-colors">
                        <agent.icon className="w-6 h-6 text-neutral-400 group-hover:text-white" />
                     </div>
                     <div className="px-5 py-3 flex-grow flex flex-col justify-center">
                        <div className="flex justify-between items-center mb-1">
                           <span className="text-white font-bold text-sm uppercase">{agent.name}</span>
                           <span className={`w-1.5 h-1.5 rounded-full ${agent.color} animate-pulse shadow-[0_0_8px_currentColor]`} />
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-wider">{agent.id}</span>
                           <span className="text-[9px] font-mono text-neutral-500 uppercase">{agent.task}</span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- 6. MAIN RESOURCE GRID --- */}
      <main className="relative z-10 flex-grow py-20 px-6 md:px-12 max-w-[1600px] mx-auto w-full">
         
         {/* HEADER + SEARCH BAR INTEGRATED HERE */}
         <div className="flex flex-col lg:flex-row items-end justify-between mb-12 gap-8 border-b border-white/10 pb-6">
            <div className="w-full lg:w-auto">
               <SectionHeader title="Database Index" meta="RESOURCE_ALLOCATION" />
            </div>

            {/* --- SEARCH BAR --- */}
            <div className="w-full lg:w-[450px] relative group">
               <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600/50 to-transparent rounded blur opacity-20 group-hover:opacity-40 transition duration-500" />
               <div className="relative flex items-center bg-black border border-white/20 h-12">
                  <div className="px-3 flex items-center justify-center border-r border-white/10 h-full">
                     <Terminal className="w-4 h-4 text-red-600" />
                  </div>
                  <input 
                     type="text" 
                     placeholder="FILTER_RESOURCES..." 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full bg-transparent border-none focus:ring-0 text-white font-mono text-sm px-4 uppercase placeholder:text-neutral-700 h-full tracking-widest"
                  />
                  <div className="px-4">
                     <Search className="w-4 h-4 text-neutral-600" />
                  </div>
               </div>
            </div>
         </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredResources.map((item) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.path)}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative h-[320px] bg-[#0A0A0A] border border-white/10 hover:border-red-600/50 transition-all duration-300 flex flex-col overflow-hidden text-left"
              >
                <div className="h-3 w-full bg-[#050505] border-b border-white/10 flex items-center justify-between px-3">
                  <div className="flex gap-1.5">
                    <div className={`w-1 h-1 rounded-full ${isHovered ? "bg-red-500 shadow-[0_0_5px_red]" : "bg-neutral-800"}`} />
                    <div className="w-1 h-1 rounded-full bg-neutral-800" />
                    <div className="w-1 h-1 rounded-full bg-neutral-800" />
                  </div>
                  <div className="text-[7px] font-mono text-neutral-600 tracking-widest">UNIT_{item.id}</div>
                </div>

                <div className="p-7 flex-grow flex flex-col relative z-20">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                    </div>
                    <span className="px-1.5 py-0.5 text-[8px] font-mono border border-white/10 text-neutral-500 rounded uppercase bg-white/5">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-2 group-hover:text-red-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-500 font-mono leading-relaxed pl-3 border-l border-white/10 group-hover:border-red-600/50 transition-colors">
                    {item.desc}
                  </p>
                  <div className="mt-auto pt-4 flex items-center gap-2 text-[10px] font-mono text-neutral-600">
                    <Database className="w-3 h-3" />
                    <span>SIZE: {item.size}</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-10 bg-white/5 backdrop-blur-md border-t border-white/10 flex items-center justify-between px-5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-30">
                  <span className="text-[9px] font-mono text-red-400 animate-pulse">
                    ACCESS_GRANTED
                  </span>
                  <Share2 className="w-3 h-3 text-white" />
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-[repeating-linear-gradient(-45deg,transparent,transparent_2px,#ffffff03_2px,#ffffff03_4px)] pointer-events-none" />
              </button>
            );
          })}
         </div>

         {/* Empty State */}
         {filteredResources.length === 0 && (
           <div className="w-full h-64 border border-dashed border-white/10 flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm mt-12">
              <ShieldCheck className="w-12 h-12 text-neutral-700 mb-4" />
              <h3 className="text-white font-mono uppercase tracking-widest">Access Denied</h3>
              <p className="text-neutral-600 text-xs font-mono mt-2">No matching protocols found for '{searchQuery}'</p>
           </div>
        )}
      </main>

      {/* --- 7. SYSTEM STATUS FOOTER --- */}
      <div className="w-full bg-neutral-950 border-t border-white/10 py-3 px-6 z-10 sticky bottom-0">
         <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono uppercase tracking-widest text-neutral-600">
            <div className="flex gap-6">
               <span className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                 SYSTEM_INTEGRITY: 100%
               </span>
               <span>TEMP: 34°C</span>
            </div>
            <div className="flex gap-4">
               <span>ENCRYPTION: AES-256</span>
               <span>VER: 4.2.0</span>
            </div>
         </div>
      </div>

      <Footer />
    </div>
  );
};

export default Datacenter;