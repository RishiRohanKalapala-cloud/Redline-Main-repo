import { useState, useEffect } from "react";
import { NavLink } from "./NavLink"; 
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, ArrowRight, Terminal, Activity, Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for the "Docking" animation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Capabilities" },
    { to: "/portfolio", label: "Archive" },
    { to: "/about", label: "Intel" },
    { to: "/contact", label: "Comms" },
  ];

  return (
    <>
      <nav 
        className={cn(
          "fixed z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          // Scroll State Logic:
          // Unscrolled: Floating, slightly wider than content, sharp corners (rounded-2xl removed)
          // Scrolled: Full width, pinned to top, sharp corners
          isScrolled 
            ? "top-0 left-0 right-0 w-full border-b border-border/40 bg-black/80 backdrop-blur-xl py-4 rounded-none" // Added rounded-none for explicit sharpness
            : "top-6 left-0 right-0 w-[95%] max-w-[1440px] mx-auto border border-white/10 bg-black/40 backdrop-blur-md rounded-none py-4 shadow-[0_0_20px_-10px_rgba(255,255,255,0.1)]" // Changed rounded-2xl to rounded-none
        )}
      >
        <div className="px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between">
            
            {/* --- LEFT: BRANDING --- */}
            <NavLink  
              to="/"
              className="flex items-center gap-3 group select-none"
            >
              <div className="relative flex items-center justify-center w-8 h-8 bg-white/5 border border-white/10 rounded-md overflow-hidden group-hover:border-red-600/50 transition-colors duration-300">
                <div className="absolute w-1 h-full bg-red-600 animate-pulse" />
                <div className="absolute w-full h-[1px] bg-red-600/50 rotate-90" />
              </div>
              
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tighter text-foreground leading-none">
                  REDLINE<span className="text-red-600">.</span>
                </span>
                <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest leading-none group-hover:text-red-600 transition-colors">
                  Sys_Online
                </span>
              </div>
            </NavLink>

            {/* --- CENTER: NAVIGATION (Desktop) --- */}
            <div className="hidden md:flex items-center justify-center bg-white/5 rounded-full px-2 py-1 border border-white/5 backdrop-blur-sm">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="relative px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground transition-all hover:text-white group overflow-hidden"
                  activeClassName="text-white bg-white/10 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                >
                  <span className="relative z-10 flex items-center gap-1">
                    {/* Hover Brackets Effect */}
                    <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600 duration-300">[</span>
                    {link.label}
                    <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600 duration-300">]</span>
                  </span>
                </NavLink>
              ))}
            </div>

            {/* --- RIGHT: CTA & ACTIONS --- */}
            <div className="hidden md:flex items-center gap-6">
              
              {/* System Status Indicator */}
              <div className="flex flex-col items-end hidden lg:flex">
                 <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    <span className="text-[10px] font-mono font-medium text-green-500 uppercase tracking-wider">Operational</span>
                 </div>
                 <span className="text-[9px] font-mono text-muted-foreground">V.4.0.2</span>
              </div>

              <div className="h-8 w-px bg-white/10" />

              <Button
                // Changed rounded-full to rounded-none for sharp edges
                className="group relative bg-red-600 hover:bg-red-700 text-white rounded-none px-6 overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]"
                size="sm"
                asChild
              >
                <a href="/contact">
                  <span className="relative z-10 flex items-center font-bold tracking-wide">
                    INITIATE
                    <Crosshair className="ml-2 w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
                  </span>
                  {/* Scanline Effect on Button */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </a>
              </Button>
            </div>

            {/* --- MOBILE TRIGGER --- */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  // Added rounded-none for sharp edges
                  className="text-foreground hover:bg-white/10 border border-white/5 rounded-none"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              
              {/* --- MOBILE MENU (TERMINAL STYLE) --- */}
              <SheetContent side="right" className="w-full sm:w-[400px] border-l border-border/50 bg-black p-0 flex flex-col">
                
                {/* Mobile Header */}
                <SheetHeader className="p-6 border-b border-white/10 bg-white/5">
                  <SheetTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-mono text-white/70 uppercase">root@redline:~#</span>
                    </div>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-600/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-600/50" />
                        <div className="w-2 h-2 rounded-full bg-green-600/50" />
                    </div>
                  </SheetTitle>
                </SheetHeader>
                
                {/* Mobile Links */}
                <div className="flex-grow p-6 space-y-1">
                  <div className="text-xs font-mono text-muted-foreground mb-4 opacity-50">// NAVIGATION PROTOCOLS</div>
                  {navLinks.map((link, i) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center justify-between p-4 text-xl font-bold text-white/60 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 rounded-sm transition-all"
                      activeClassName="text-white bg-red-600/10 border-red-600/20"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-mono text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                        {link.label}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600" />
                    </NavLink>
                  ))}
                </div>

                {/* Mobile Footer Data */}
                <div className="p-6 border-t border-white/10 bg-white/5">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                     <div className="p-3 bg-black border border-white/10 rounded">
                        <div className="text-[10px] text-muted-foreground font-mono uppercase">Server Time</div>
                        <div className="text-sm font-bold text-white">
                           {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                     </div>
                     <div className="p-3 bg-black border border-white/10 rounded">
                        <div className="text-[10px] text-muted-foreground font-mono uppercase">Latency</div>
                        <div className="text-sm font-bold text-green-500">24ms</div>
                     </div>
                  </div>

                  <Button
                    // Changed rounded-sm to rounded-none for sharp edges
                    className="w-full bg-red-600 hover:bg-red-700 text-white rounded-none h-14 font-bold text-lg tracking-widest uppercase shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                    onClick={() => setIsOpen(false)}
                    asChild
                  >
                    <a href="/contact">
                       Execute Project
                       <Activity className="ml-2 w-4 h-4 animate-pulse" />
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;