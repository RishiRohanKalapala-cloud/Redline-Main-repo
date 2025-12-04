import React from 'react';
import { NavLink } from 'react-router-dom'; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity, Cpu, Globe, ArrowUp, Send, Download, Smartphone } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background text-foreground w-full pt-20 overflow-hidden font-sans border-t border-border/50 selection:bg-red-900 selection:text-white">
      
      {/* 1. BACKGROUND LAYERS */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 2. MAIN CONTENT GRID */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-border/50">
          
          {/* COLUMN 1: BRAND & MISSION (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white animate-pulse" />
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-red-600">
                  System Online
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Redline.co</h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                We engineer the digital infrastructure that powers the next generation of industry leaders. Precision, speed, and scale.
              </p>
            </div>

            <div className="mt-12 lg:mt-0 font-mono text-xs text-muted-foreground space-y-2">
              <div className="flex items-center gap-2">
                <Globe className="w-3 h-3" /> HYDERABAD, INDIA
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-3 h-3" /> SERVERS: OPERATIONAL
              </div>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION MATRIX (Span 4) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {/* Services */}
            <div className="flex flex-col gap-4">
              <h4 className="font-mono text-xs font-bold text-red-600 uppercase tracking-widest mb-2">Modules</h4>
              {[
                { name: "AI Infrastructure", path: "/services" },
                { name: "Mobile Ecosystems", path: "/services" },
                { name: "Web Architecture", path: "/services" },
                { name: "Consulting", path: "/services" }
              ].map((link, i) => (
                <NavLink 
                  key={i} 
                  to={link.path} 
                  className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="w-1 h-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Company & Education */}
            <div className="flex flex-col gap-6">
              {/* Protocol */}
              <div className="flex flex-col gap-4">
                <h4 className="font-mono text-xs font-bold text-red-600 uppercase tracking-widest mb-2">Protocol</h4>
                {[
                  { name: "Agency Profile", path: "/about" },
                  { name: "Case Studies", path: "/portfolio" },
                  { name: "Careers", path: "/careers" },
                  { name: "Contact Hub", path: "/contact" }
                ].map((link, i) => (
                  <NavLink 
                    key={i} 
                    to={link.path} 
                    className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="w-1 h-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Education */}
              <div className="flex flex-col gap-4">
                <h4 className="font-mono text-xs font-bold text-red-600 uppercase tracking-widest mb-2">Education</h4>
                {[
                  { name: "Tools & Resources", path: "/tools" }
                ].map((link, i) => (
                  <button
                    key={i}
                    onClick={() => window.open(link.path, "_blank", "noopener,noreferrer")}
                    className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                  >
                    <span className="w-1 h-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 3: TRANSMISSION & DOWNLOAD (Span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Newsletter */}
            <div className="bg-card/30 border border-border/50 p-6 backdrop-blur-sm">
              <h4 className="font-bold text-lg mb-2">Initialize Transmission</h4>
              <p className="text-xs text-muted-foreground mb-4">
                Receive quarterly technical briefings and architecture patterns.
              </p>
              
              <form className="flex gap-2">
                <Input 
                  placeholder="email@protocol.com" 
                  className="bg-background border-border focus:border-red-600 transition-colors font-mono text-xs h-10"
                />
                <Button size="icon" className="bg-red-600 hover:bg-red-700 text-white shrink-0 h-10 w-10">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>

            {/* Mobile App Downloads */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                 <Smartphone className="w-4 h-4 text-red-600" />
                 <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile Uplink</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {/* iOS Button */}
                <a href="#" className="group flex items-center justify-center gap-3 p-3 bg-background border border-border hover:border-red-600 transition-all duration-300">
                  <svg className="w-5 h-5 fill-current text-foreground group-hover:text-red-600 transition-colors" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.23-3.14-2.43-1.7-2.45-3-6.93-1.23-10.02 1.76-3.07 3.53-3.6 6-3.32 1.23.14 2.23.82 2.93.82.7 0 2.05-1.01 3.45-.87 1.18.12 2.24.64 2.92 1.63-.08.06-1.75 1.02-1.75 4.02 0 3.22 2.84 4.3 2.97 4.35-.03.11-0.45 1.56-1.54 3.32zM13 3.5c.73-.83 1.21-1.96 1.08-3.11-1.06.05-2.32.71-3.06 1.57-.65.74-1.21 1.93-1.07 3.07 1.18.09 2.37-.71 3.05-1.53z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] text-muted-foreground font-mono uppercase leading-none">Download on</div>
                    <div className="text-xs font-bold leading-tight group-hover:text-red-600 transition-colors">App Store</div>
                  </div>
                </a>

                {/* Android Button */}
                <a href="#" className="group flex items-center justify-center gap-3 p-3 bg-background border border-border hover:border-red-600 transition-all duration-300">
                  <svg className="w-5 h-5 fill-current text-foreground group-hover:text-red-600 transition-colors" viewBox="0 0 24 24">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] text-muted-foreground font-mono uppercase leading-none">Get it on</div>
                    <div className="text-xs font-bold leading-tight group-hover:text-red-600 transition-colors">Google Play</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Socials & Top */}
            <div className="pt-6 border-t border-border/50 flex justify-between items-center">
               <div className="flex gap-4">
                 <a href="#" className="p-2 bg-background border border-border hover:border-red-600 hover:text-red-600 transition-colors rounded-md group">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                 </a>
                 <a href="#" className="p-2 bg-background border border-border hover:border-red-600 hover:text-red-600 transition-colors rounded-md group">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                 </a>
               </div>
               
               <button 
                 onClick={scrollToTop} 
                 className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-red-600 transition-colors"
               >
                 To Surface <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
               </button>
            </div>
          </div>

        </div>

        {/* 3. MASSIVE FOOTER TEXT */}
        <div className="relative pt-12 pb-4 overflow-hidden flex flex-col items-center justify-end">
          <h1 className="text-[15rem] leading-[0.8] font-bold tracking-tighter text-center select-none text-red-600 mix-blend-difference opacity-90">
            redline.co
          </h1>
          
          <div className="w-full flex justify-between items-center text-[10px] md:text-xs text-muted-foreground font-mono uppercase tracking-widest border-t border-border/30 pt-4 mt-2">
            <div className="flex gap-4">
              <span>© {new Date().getFullYear()} Redline Inc.</span>
              <span className="hidden md:inline">|</span>
              <a href="#" className="hover:text-red-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms</a>
            </div>
            <div className="flex gap-2 items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              ALL SYSTEMS NORMAL
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;