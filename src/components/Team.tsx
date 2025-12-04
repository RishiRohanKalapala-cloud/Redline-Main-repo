import { Linkedin, Github, Mail, Terminal, Cpu, Shield, Activity, Hash, Code2 } from "lucide-react";

const teamMembers = [
  {
    id: "OP_01",
    name: "Alex Chen",
    role: "Chief Architect",
    specialty: "Distributed Systems",
    clearance: "LVL_5",
    bio: "15+ years building scalable systems. Former lead architect at Fortune 500 companies.",
    status: "ONLINE",
    commits: "12,403",
    linkedin: "#",
    github: "#",
    email: "alex@redlinecodex.com"
  },
  {
    id: "OP_02",
    name: "Sarah Martinez",
    role: "Head of AI",
    specialty: "Neural Networks",
    clearance: "LVL_4",
    bio: "ML researcher turned practitioner. Specializes in production-grade neural networks.",
    status: "BUSY",
    commits: "8,920",
    linkedin: "#",
    github: "#",
    email: "sarah@redlinecodex.com"
  },
  {
    id: "OP_03",
    name: "James Park",
    role: "Mobile Lead",
    specialty: "Native Core",
    clearance: "LVL_4",
    bio: "Native mobile expert. Built apps serving 10M+ users across iOS and Android.",
    status: "OFFLINE",
    commits: "6,215",
    linkedin: "#",
    github: "#",
    email: "james@redlinecodex.com"
  },
  {
    id: "OP_04",
    name: "Emily Rodriguez",
    role: "Senior Engineer",
    specialty: "Edge Computing",
    clearance: "LVL_3",
    bio: "Full-stack specialist. Expert in modern web frameworks and edge computing.",
    status: "ONLINE",
    commits: "5,400",
    linkedin: "#",
    github: "#",
    email: "emily@redlinecodex.com"
  }
];

const Team = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden border-b border-border/50 selection:bg-red-900 selection:text-white">
      
      {/* 1. BACKGROUND LAYERS */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* Massive Watermark */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 text-right pointer-events-none select-none z-0">
        <span className="text-[20vw] font-bold leading-none text-foreground/5 tracking-tighter uppercase whitespace-nowrap opacity-50">
          UNIT
        </span>
      </div>

      {/* Vertical Data Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-red-600/20 z-0 hidden md:block">
         <div className="sticky top-1/2 w-2 h-2 -ml-1 bg-red-600 shadow-[0_0_15px_red]" />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* 2. HEADER: COMMAND TERMINAL STYLE */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 border-b border-border/50 pb-8 relative bg-background/80 backdrop-blur-sm">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-3 mb-4 font-mono text-xs text-red-600 tracking-widest uppercase">
              <Terminal className="w-4 h-4" />
              <span>// PERSONNEL_DATABASE</span>
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-foreground uppercase leading-[0.9]">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">Operatives</span>.
            </h2>
          </div>

          <div className="flex flex-col items-end text-right gap-2">
             <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                <span>Active_Nodes: {teamMembers.length}</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             </div>
             <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
               Accessing confidential files of the lead engineering unit.
             </p>
          </div>
        </div>

        {/* 3. THE PERSONNEL GRID (Zero Gap) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/50 border border-border/50">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group relative bg-background h-full p-8 flex flex-col justify-between overflow-hidden hover:bg-neutral-900 transition-colors duration-500"
            >
              {/* Hover Scanline */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/5 to-transparent h-[200%] w-full -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />
              
              {/* Top Meta Data */}
              <div className="flex justify-between items-start mb-8 relative z-10">
                 <div className="flex flex-col">
                    <span className="font-mono text-[10px] text-red-600 mb-1">{member.id}</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider border border-border px-1">
                       {member.clearance}
                    </span>
                 </div>
                 {/* Status Light */}
                 <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${member.status === 'ONLINE' ? 'bg-green-500 shadow-[0_0_5px_lime]' : 'bg-neutral-600'}`} />
                    <span className="text-[9px] font-mono text-muted-foreground">{member.status}</span>
                 </div>
              </div>

              {/* Avatar Visualization (CSS Radar) */}
              <div className="relative w-24 h-24 mb-8 mx-auto group-hover:scale-110 transition-transform duration-500">
                 <div className="absolute inset-0 border border-border rounded-full" />
                 <div className="absolute inset-2 border border-red-600/30 rounded-full border-t-transparent animate-[spin_4s_linear_infinite]" />
                 <div className="absolute inset-0 flex items-center justify-center bg-red-600/5 backdrop-blur-sm rounded-full overflow-hidden">
                    <span className="text-2xl font-bold text-red-600 font-mono">
                       {member.name.charAt(0)}{member.name.split(' ')[1].charAt(0)}
                    </span>
                 </div>
                 {/* Glitch Overlay on Hover */}
                 <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-100" />
              </div>

              {/* Main Content */}
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-white transition-colors">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-red-600 mb-4 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                   <Code2 className="w-3 h-3" /> {member.role}
                </div>

                <div className="w-full h-px bg-border/50 mb-4 group-hover:bg-red-600/50 transition-colors" />

                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div>
                      <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Specialty</div>
                      <div className="text-xs font-bold text-foreground">{member.specialty}</div>
                   </div>
                   <div>
                      <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Commits</div>
                      <div className="text-xs font-bold text-foreground font-mono">{member.commits}</div>
                   </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-auto pt-6 flex justify-center md:justify-start gap-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                 <a href={member.linkedin} className="hover:text-red-600 transition-colors"><Linkedin className="w-4 h-4" /></a>
                 <a href={member.github} className="hover:text-red-600 transition-colors"><Github className="w-4 h-4" /></a>
                 <a href={`mailto:${member.email}`} className="hover:text-red-600 transition-colors"><Mail className="w-4 h-4" /></a>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
            </div>
          ))}
        </div>

        {/* 4. BOTTOM DECORATIVE ELEMENT */}
        <div className="mt-16 flex justify-between items-center border-t border-border/50 pt-4 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
           <div className="flex items-center gap-2">
              <Hash className="w-3 h-3 text-red-600" /> 
              <span>Database_Sync: Complete</span>
           </div>
           <div>
              SECURE_CONNECTION_ESTABLISHED
           </div>
        </div>

      </div>
    </section>
  );
};

export default Team;