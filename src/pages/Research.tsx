import React from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists
import { Button } from "@/components/ui/button"; // Keeping Button for the reset/back links
import { Terminal, Activity, Clock, Server, ArrowUp, ArrowUpRight, Hash } from "lucide-react";
import clsx from 'clsx'; 

const Research = () => {
    // Placeholder logic for Back to Hub/Page
    const handleBack = () => { /* Logic to navigate back, perhaps history.goBack() */ };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col font-sans selection:bg-red-900 selection:text-white text-white">
        
        {/* 1. CUSTOM SYSTEM HEADER (REDLINE_DB Theme) */}
        <header className="sticky top-0 z-50 w-full bg-neutral-950/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-[1920px] mx-auto px-6 h-16 flex items-center justify-between">
                
                {/* Left: Breadcrumb / Identity */}
                <div className="flex items-center gap-6">
                    <Link to="/" className="group flex items-center gap-3">
                       <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                          <Terminal className="w-4 h-4 text-white" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-sm font-bold text-white leading-none tracking-tight">REDLINE_DB</span>
                          <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest group-hover:text-red-600 transition-colors">Archive_Access</span>
                       </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600">
                       <span>/</span>
                       <Link to="/tools" className="hover:text-white transition-colors">Tools</Link>
                       <span>/</span>
                       <span className="text-red-600">Research</span>
                    </div>
                </div>

                {/* Right: Global Stats (Placeholder - System Health) */}
                <div className="flex items-center gap-6">
                     <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Protocol Status</span>
                        <span className="text-sm font-bold text-red-600 font-mono">DORMANT</span>
                     </div>
                     <div className="w-px h-8 bg-white/10 hidden md:block" />
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest">Update_Queue</span>
                     </div>
                </div>
            </div>
        </header>

        <main className="flex-1 w-full relative">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />

            <div className="max-w-4xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
                
                {/* Placeholder/Under Development Block */}
                <div className="bg-black border border-red-600/50 shadow-xl shadow-red-900/30 p-10 sm:p-16 text-center relative overflow-hidden">
                    
                    {/* Header Bar Accent */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-red-600/70 animate-pulse-slow" />

                    <Terminal className="w-16 h-16 text-red-900/50 mx-auto mb-6 animate-pulse" />
                    
                    <h1 className="text-4xl sm:text-5xl font-mono font-bold tracking-tight text-red-600 uppercase mb-4">
                        // PROTOCOL_DORMANT
                    </h1>
                    
                    <p className="text-lg font-mono text-neutral-400 max-w-2xl mx-auto mb-8 border-t border-b border-white/10 py-4">
                        RESEARCH_ARCHIVE_MODULE IS CURRENTLY OFFLINE. DATA IS IN QUEUE FOR ACADEMIC WHITE PAPER AND EXPERIMENTAL REPORT INTEGRATION.
                    </p>

                    <div className="flex justify-center items-center gap-6 mb-8">
                        <span className="flex items-center gap-2 text-sm font-mono text-neutral-500 uppercase tracking-widest">
                            <Clock className="w-4 h-4 text-red-500" /> STATUS: AWAITING_DATA_PUSH
                        </span>
                        <span className="flex items-center gap-2 text-sm font-mono text-neutral-500 uppercase tracking-widest">
                            <Activity className="w-4 h-4 text-red-500" /> ETA: TBD
                        </span>
                    </div>

                    <div className="flex justify-center gap-4">
                        <Button 
                            asChild 
                            onClick={handleBack} 
                            className="bg-neutral-800/50 hover:bg-neutral-700 text-neutral-300 font-bold text-xs uppercase tracking-widest border border-white/10"
                        >
                            <Link to="/Tools">RETURN_TO_DB</Link>
                        </Button>
                        <Button 
                            asChild 
                            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest"
                        >
                            <a href="mailto:contact@redlinedb.com">REQUEST_UPDATE <ArrowUpRight className="w-4 h-4 ml-2" /></a>
                        </Button>
                    </div>
                    
                    {/* Corner accents */}
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600" />
                </div>
                
            </div>
        </main>
        
        <Footer />
    </div>
  );
};

export default Research;