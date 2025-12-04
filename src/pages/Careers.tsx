import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Mail, 
  ShieldCheck, 
  UserCheck, 
  Sparkles, 
  Lock, 
  Terminal, 
  Cpu, 
  Activity,
  Users
} from "lucide-react";

const Careers = () => {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-red-900 selection:text-white border-x border-white/5 max-w-[1440px] mx-auto box-content shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)]">
      <Navbar />
      
      {/* 1. HERO SECTION: The "Vanguard" */}
      <section className="relative min-h-[75vh] flex flex-col justify-end pb-20 bg-background border-b border-border/50 overflow-hidden pt-32">
        
        {/* Background: Abstract Data Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-border/30 bg-gradient-to-b from-background via-red-950/5 to-background pointer-events-none" />
        
        {/* Massive Background Text watermark */}
        <div className="absolute bottom-20 right-[-5%] text-[20vw] font-bold leading-none text-foreground/5 pointer-events-none select-none tracking-tighter uppercase z-0">
          UNIT
        </div>

        {/* The "Red Line" Graphic */}
        <div className="absolute left-8 md:left-[50%] top-0 bottom-0 w-px bg-red-600/20 z-0 hidden md:block">
          <div className="sticky top-1/2 w-2 h-2 -ml-1 bg-red-600 shadow-[0_0_15px_red]" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Meta Data Bar */}
          <div className="flex justify-between items-end border-b border-red-600 mb-12 pb-4">
             <div className="flex flex-col">
                <span className="font-mono text-xs text-red-600 mb-1"> // PERSONNEL_LOG</span>
                <span className="font-bold text-sm tracking-widest uppercase">Redline Operatives</span>
             </div>
             <div className="hidden md:flex gap-8 text-right font-mono text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                   <Users className="w-3 h-3 text-red-600" /> SQUAD_SIZE: 50+
                </div>
                <div className="flex items-center gap-2">
                   <Activity className="w-3 h-3 text-green-500 animate-pulse" /> STATUS: ACTIVE
                </div>
             </div>
          </div>

          {/* Main Typographic Headline */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] uppercase">
                Join The <br />
                <span className="outline-text text-transparent bg-clip-text bg-gradient-to-b from-transparent to-transparent stroke-foreground" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>
                  Vanguard
                </span>
                <span className="text-red-600">.</span>
              </h1>
            </div>
            
            {/* Context */}
            <div className="flex flex-col justify-end pb-4">
              <div className="max-w-md bg-background/80 backdrop-blur-sm border-l-2 border-red-600 pl-6 py-2">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We are not a family. We are a high-performance team. We engineer the digital infrastructure of tomorrow.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. STATUS SECTION: "System Lockdown" Aesthetic */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
        <div className="w-full relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-0 border border-red-600/30 bg-red-950/5">
            
            {/* Left: The Alert Visual */}
            <div className="lg:col-span-5 p-12 border-b lg:border-b-0 lg:border-r border-red-600/30 flex flex-col justify-center items-center text-center relative overflow-hidden">
               {/* Animated Background Pattern */}
               <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] animate-shimmer pointer-events-none" />
               
               <div className="w-24 h-24 rounded-full border-2 border-red-600 flex items-center justify-center mb-6 relative">
                  <Lock className="w-10 h-10 text-red-600" />
                  <div className="absolute inset-0 rounded-full border border-red-600 animate-ping opacity-20" />
               </div>
               
               <h2 className="text-3xl font-bold text-red-500 uppercase tracking-widest mb-2">System Locked</h2>
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/20 border border-red-600/50 rounded text-red-500 font-mono text-xs">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  CAPACITY_REACHED
               </div>
            </div>

            {/* Right: The Data Readout */}
            <div className="lg:col-span-7 p-12">
               <div className="mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Current Deployment Status</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    The Redline team is currently fully staffed. We have reached our headcount goals for Q4 as we focus on shipping critical infrastructure for our existing partners.
                  </p>
               </div>

               {/* Capacity Bar Visual */}
               <div className="mb-8">
                  <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2">
                     <span>TEAM_LOAD</span>
                     <span className="text-red-600">100%</span>
                  </div>
                  <div className="w-full h-2 bg-muted/30 overflow-hidden">
                     <div className="h-full bg-red-600 w-full animate-pulse" />
                  </div>
               </div>

               {/* The "Ghost" List - Showing what was filled */}
               <div className="space-y-3 opacity-60 pointer-events-none select-none grayscale">
                  {["Senior Full-Stack Engineer", "AI Infrastructure Lead", "Product Designer"].map((role, i) => (
                     <div key={i} className="flex justify-between items-center text-sm border-b border-dashed border-border/50 pb-2">
                        <span className="line-through text-muted-foreground">{role}</span>
                        <span className="text-xs font-mono text-red-600">[FILLED]</span>
                     </div>
                  ))}
               </div>

               <div className="mt-8 pt-8 border-t border-border/50">
                  <p className="text-sm font-medium mb-4">Don't wait for the unlock.</p>
                  <Button 
                    variant="outline"
                    className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    asChild
                  >
                    <a href="mailto:careers@redline.co">
                      <Terminal className="mr-2 w-4 h-4" />
                      Upload Credentials to Database
                    </a>
                  </Button>
               </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. OPERATOR STANDARDS (Culture) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border/50 relative">
        <div className="w-full">
          
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-white/10 bg-white/5 rounded-full">
               <Sparkles className="w-4 h-4 text-red-600" />
               <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Pre-Requisites</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
              We Don't Hire Employees.<br />
              <span className="text-red-600">We Recruit Operators.</span>
            </h2>
            <p className="text-muted-foreground">
               We review our "Reserve Database" first when positions open. Here is the code we live by:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                 icon: Cpu,
                 title: "Obsessive Craft", 
                 desc: "You don't just write code; you engineer solutions. You care about the invisible details that ensure 99.99% reliability." 
              },
              { 
                 icon: UserCheck,
                 title: "Radical Autonomy", 
                 desc: "We don't micromanage. We hire adults who can take a vague problem and drive it to a shipped solution without hand-holding." 
              },
              { 
                 icon: ShieldCheck,
                 title: "System Thinking", 
                 desc: "You understand that code doesn't live in a vacuum. You build for scale, maintainability, and architectural purity." 
              }
            ].map((item, i) => (
              <div key={i} className="group bg-background border border-border p-10 hover:border-red-600 transition-colors duration-500 relative overflow-hidden">
                {/* Hover Accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-red-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                
                <div className="w-12 h-12 bg-red-600/5 flex items-center justify-center mb-8 border border-red-600/10 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-red-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FOOTER CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-border/50">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tighter">
            Keep us on your radar.
          </h2>
          <div className="flex gap-4">
             <Button 
               size="lg" 
               className="h-14 px-10 text-lg bg-red-600 hover:bg-red-700 text-white rounded-none font-bold"
               asChild
             >
               <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                 Follow Operations on LinkedIn
                 <ArrowRight className="ml-2 w-5 h-5" />
               </a>
             </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;