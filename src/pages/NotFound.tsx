import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Terminal, ArrowLeft, RefreshCw, ShieldAlert, Power, Activity } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const [logLines, setLogLines] = useState<string[]>([
    "Initializing recovery protocols...",
    "Error: route_not_found exception",
    "Tracing packet trajectory...",
    "Packet lost in void at 0x00000404"
  ]);

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    
    // Simulate active logging
    const newLines = [
      `> Attempting handshake with: ${location.pathname}`,
      "> HOST_UNREACHABLE",
      "> KERNEL_PANIC: Critical navigation failure",
      "> DUMPING_STACK_TRACE...",
      "> ...",
      "> ...",
      "> SYSTEM_HALTED"
    ];

    let delay = 0;
    newLines.forEach((line, i) => {
      delay += Math.random() * 500 + 200;
      setTimeout(() => {
        setLogLines(prev => [...prev.slice(-6), line]); // Keep last 7 lines
      }, delay);
    });

  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-black text-red-600 overflow-hidden font-mono selection:bg-red-900 selection:text-white perspective-1000">
      
      {/* 1. CRT SCREEN EFFECTS */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        {/* Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />
        {/* Screen Flicker */}
        <div className="absolute inset-0 bg-white/5 opacity-[0.02] animate-flicker pointer-events-none" />
      </div>

      {/* 2. BACKGROUND LAYERS */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#330000_1px,transparent_1px),linear-gradient(to_bottom,#330000_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />
      <div className="absolute top-0 w-full h-full bg-gradient-to-b from-red-900/10 via-transparent to-red-900/20 pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full px-6 flex flex-col items-center text-center">
        
        {/* TOP WARNING BANNER */}
        <div className="flex items-center gap-3 border border-red-600/50 bg-red-950/30 px-6 py-2 rounded-none mb-12 animate-pulse">
           <ShieldAlert className="w-5 h-5 text-red-500" />
           <span className="text-sm font-bold tracking-[0.2em] uppercase text-red-500">System_Breach // Route_Missing</span>
        </div>

        {/* GLITCH 404 TITLE */}
        <div className="relative mb-8">
          <h1 className="text-[12rem] leading-[0.8] font-black tracking-tighter text-transparent bg-clip-text bg-white stroke-red-600 glitch-layers select-none" data-text="404">
            404
          </h1>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-sm font-bold tracking-[1em] text-red-600/50 uppercase whitespace-nowrap">
            Void_Sector
          </div>
        </div>

        {/* SEVERED CONNECTION VISUAL */}
        <div className="w-full max-w-lg flex items-center justify-center gap-0 mb-12 relative h-12">
           {/* Left Cable */}
           <div className="h-1 bg-red-800 w-1/3 shadow-[0_0_10px_red] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
           </div>
           
           {/* The Break (Sparks) */}
           <div className="w-1/3 flex justify-center items-center relative overflow-visible">
              <Activity className="text-red-500 w-12 h-12 animate-bounce opacity-50 absolute" />
              <div className="absolute w-20 h-[1px] bg-red-500 rotate-12 opacity-0 animate-spark-1" />
              <div className="absolute w-16 h-[1px] bg-red-500 -rotate-12 opacity-0 animate-spark-2" />
              <div className="text-xs text-red-600 font-mono bg-black px-2 z-10 border border-red-900/50">LINK_SEVERED</div>
           </div>

           {/* Right Cable */}
           <div className="h-1 bg-red-900/30 w-1/3 dashed-line" />
        </div>

        {/* TERMINAL LOG */}
        <div className="w-full max-w-xl bg-black border border-red-900/50 p-6 text-left mb-10 shadow-[0_0_30px_rgba(220,38,38,0.1)] relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-600/50" />
          <div className="flex justify-between items-center border-b border-red-900/30 pb-2 mb-4">
             <div className="flex items-center gap-2 text-xs text-red-400">
                <Terminal className="w-3 h-3" />
                <span>debug_console.exe</span>
             </div>
             <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-600/50" />
                <div className="w-2 h-2 rounded-full bg-red-600/50" />
             </div>
          </div>
          
          <div className="font-mono text-xs md:text-sm space-y-1 h-32 overflow-hidden flex flex-col justify-end">
            {logLines.map((line, i) => (
              <div key={i} className={`${i === logLines.length - 1 ? 'text-white animate-pulse' : 'text-red-500/70'}`}>
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          <a href="/">
            <Button 
              size="lg" 
              className="h-14 px-8 bg-red-600 hover:bg-red-700 text-white rounded-none border border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] uppercase tracking-wider font-bold transition-all hover:scale-105 group"
            >
              <Power className="mr-2 w-4 h-4 group-hover:text-black transition-colors" />
              Hard Reboot (Home)
            </Button>
          </a>
          
          <Button 
            variant="outline"
            size="lg" 
            onClick={() => window.history.back()}
            className="h-14 px-8 border-red-900 text-red-500 hover:bg-red-950 hover:text-white rounded-none uppercase tracking-wider font-bold"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Trace Back
          </Button>
        </div>

      </div>

      {/* 3. FOOTER ERROR CODE */}
      <div className="absolute bottom-8 text-[10px] font-mono text-red-900/50 uppercase tracking-[0.5em] select-none">
         Error_Code: 0x800404_PAGE_VOID // END_OF_LINE
      </div>

      {/* CSS STYLES */}
      <style>{`
        .glitch-layers {
          position: relative;
          color: white;
        }
        .glitch-layers::before,
        .glitch-layers::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
        }
        .glitch-layers::before {
          left: 2px;
          text-shadow: -2px 0 #ff0000;
          clip-path: inset(20% 0 80% 0);
          animation: glitch-anim-1 2s infinite linear alternate-reverse;
        }
        .glitch-layers::after {
          left: -2px;
          text-shadow: -2px 0 #00ffff;
          clip-path: inset(60% 0 10% 0);
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim-1 {
          0% { clip-path: inset(20% 0 80% 0); }
          20% { clip-path: inset(60% 0 10% 0); }
          40% { clip-path: inset(40% 0 50% 0); }
          60% { clip-path: inset(80% 0 5% 0); }
          80% { clip-path: inset(10% 0 70% 0); }
          100% { clip-path: inset(30% 0 20% 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip-path: inset(10% 0 60% 0); }
          20% { clip-path: inset(30% 0 10% 0); }
          40% { clip-path: inset(70% 0 20% 0); }
          60% { clip-path: inset(20% 0 50% 0); }
          80% { clip-path: inset(50% 0 30% 0); }
          100% { clip-path: inset(0% 0 90% 0); }
        }
        @keyframes flicker {
          0% { opacity: 0.02; }
          5% { opacity: 0.05; }
          10% { opacity: 0.02; }
          15% { opacity: 0.06; }
          20% { opacity: 0.02; }
          50% { opacity: 0.02; }
          55% { opacity: 0.05; }
          60% { opacity: 0.02; }
          100% { opacity: 0.02; }
        }
        .animate-flicker {
          animation: flicker 2s infinite;
        }
        @keyframes spark-1 {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; transform: rotate(15deg) scale(1.2); }
        }
        .animate-spark-1 {
          animation: spark-1 0.1s infinite;
        }
        @keyframes spark-2 {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; transform: rotate(-25deg) scale(1.5); }
        }
        .animate-spark-2 {
          animation: spark-2 0.15s infinite;
        }
        .dashed-line {
          background-image: linear-gradient(to right, #7f1d1d 50%, transparent 50%);
          background-size: 10px 100%;
        }
      `}</style>
    </div>
  );
};

export default NotFound;