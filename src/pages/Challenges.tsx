import React, { useState, useMemo, useEffect } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists in the theme
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, Trophy, ExternalLink, Globe, Home, ArrowUp, Link2, Terminal, Activity, Hash, Filter, Search, ArrowUpRight, XCircle, Clock
} from "lucide-react";

// --- Custom SVG Logo Components for Platforms (Refined for distinct shapes/colors) ---
// Note: LeetCode/HackerRank/Google/Kaggle SVGs are kept as provided/standard
const LeetCodeLogo = (props) => (
  // Standard LeetCode icon path
  <svg {...props} viewBox="0 0 1024 1024" fill="currentColor"><path d="M761.6 102.4h153.6v153.6H761.6zM761.6 768h153.6v153.6H761.6zM563.2 102.4h153.6v153.6H563.2zM358.4 102.4h153.6v153.6H358.4zM160 102.4h153.6v153.6H160zM160 307.2h153.6v153.6H160zM160 512h153.6v153.6H160zM160 716.8h153.6v153.6H160zM358.4 716.8h153.6v153.6H358.4zM563.2 716.8h153.6v153.6H563.2zM358.4 307.2h358.4a153.6 153.6 0 01153.6 153.6v102.4a153.6 153.6 0 01-153.6 153.6H358.4V307.2zM512 409.6v204.8h102.4a102.4 102.4 0 000-204.8H512z"></path></svg>
);
const HackerRankLogo = (props) => (
    // Standard HackerRank icon path
    <svg {...props} viewBox="0 0 16 16" fill="currentColor"><path d="M12.637.01L16 3.385v9.23L12.637 16H3.363L0 12.615V3.385L3.363.01h9.274zM8 11.385a3.385 3.385 0 100-6.77 3.385 3.385 0 000 6.77zm0 1.23a4.615 4.615 0 110-9.23 4.615 4.615 0 010 9.23zM12.308 9.23H10.46v-2.46h1.849V4.615H8.614V2.77h3.694v6.46zm-8.616 0H1.846V4.615h1.846v4.615z"></path></svg>
);
const CodeChefLogo = (props) => (
    // Standard CodeChef icon path (Chef hat)
    <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M22 13.111h-4.333v-2.222h4.333v2.222zm-6.556 0H11.11v-2.222h4.334v2.222zm-6.555 0H4.556v-2.222h4.333v2.222zm-2.11-4.444H2V6.444h4.334v2.223zm6.555 0h4.334V6.444h-4.334v2.223zm6.556 0h4.333V6.444H20v2.223zm-13.11 8.889H2v-6.666h4.334v6.666zm6.555 0h4.334v-6.666h-4.334v6.666zM20 17.556h2v-6.666h-2v6.666zM2 13.111V4.222h2.222V2h15.556v2.222H22v8.889h-2.222v2.222h-4.334v2.223H8.556v-2.223H4.222v-2.222H2z"></path></svg>
);
const CodeforcesLogo = (props) => (
    // Standard Codeforces icon path (Circle/Target)
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M8 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm4 6a2 2 0 1 1 2-2 2 2 0 0 1-2 2z"/><path d="M12 8a4 4 0 0 0-4 4"/></svg>
);
const GoogleLogo = (props) => (
    // Standard Google G icon path
    <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
);
const KaggleLogo = (props) => (
    // Standard Kaggle K icon path
    <svg {...props} viewBox="0 0 32 32" fill="currentColor"><path d="M21.282 25.753l-8.256-8.256-4.225 4.225-3.763 3.763-2.76-2.76 12.22-12.22 3.018-3.018 2.76 2.76-3.018 3.018-4.226 4.225 8.257 8.257-8.035 8.035zM6.92 25.992l-1.88-1.88 4.903-4.903 1.88 1.88-4.902 4.903z"></path></svg>
);
const AtCoderLogo = (props) => (
    // Custom SVG for AtCoder (A + Target)
    <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L2 22h20z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 5L7 16h10z" fill="currentColor"/></svg>
);
const TopCoderLogo = (props) => (
    // Custom SVG for TopCoder (T + Trophy-like shape)
    <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M2 15h20v6H2zM12 1L7 15h10z" fill="currentColor"/></svg>
);


const platforms = [
    { name: "LeetCode", icon: LeetCodeLogo, url: "https://leetcode.com/contest/" },
    { name: "HackerRank", icon: HackerRankLogo, url: "https://www.hackerrank.com/contests" },
    { name: "CodeChef", icon: CodeChefLogo, url: "https://www.codechef.com/contests" },
    { name: "Codeforces", icon: CodeforcesLogo, url: "https://codeforces.com/contests" },
    { name: "Google", icon: GoogleLogo, url: "https://codingcompetitions.withgoogle.com/" },
    { name: "Kaggle", icon: KaggleLogo, url: "https://www.kaggle.com/competitions" },
    { name: "AtCoder", icon: AtCoderLogo, url: "https://atcoder.jp/contests/" }, 
    { name: "TopCoder", icon: TopCoderLogo, url: "https://www.topcoder.com/challenges" },
];

const upcomingContests = [
    { platform: "LeetCode", name: "Weekly Contest 460", date: "28 July 2025, 2:30 AM IST", url: "https://leetcode.com/contest/" },
    { platform: "LeetCode", name: "Biweekly Contest 162", date: "27 July 2025, 2:30 PM IST", url: "https://leetcode.com/contest/" },
    { platform: "HackerRank", name: "Salesforce – Agent of Change Challenge", date: "26 July 2025", url: "https://www.hackerrank.com/contests" },
    { platform: "HackerRank", name: "UKG India Pioneers Challenge", date: "27 July 2025", url: "https://www.hackerrank.com/contests" },
    { platform: "CodeChef", name: "Starters 150", date: "29 July 2025", url: "https://www.codechef.com/contests" },
    { platform: "Codeforces", name: "Codeforces Round 998 (Div. 2)", date: "30 July 2025", url: "https://codeforces.com/contests" },
    { platform: "AtCoder", name: "Beginner Contest 380", date: "27 July 2025", url: "https://atcoder.jp/contests/" },
    { platform: "TopCoder", name: "SRM 860", date: "Weekly", url: "https://www.topcoder.com/challenges" },
    { platform: "Google", name: "Kick Start Round H 2025", date: "15 Aug 2025", url: "https://codingcompetitions.withgoogle.com/kickstart" },
    { platform: "Kaggle", name: "Titanic - Machine Learning from Disaster", date: "Ongoing", url: "https://www.kaggle.com/competitions" },
];

// --- Custom Components from the Reference Theme ---

const FilterPill = ({ label, active, onClick, icon: Icon }: any) => (
  <button
    onClick={onClick}
    className={`
      relative group px-4 py-2 text-[10px] font-mono uppercase tracking-widest transition-all border
      ${active 
        ? 'bg-red-600 text-white border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.4)]' 
        : 'bg-black/40 text-neutral-500 border-white/10 hover:border-red-600/50 hover:text-white'}
    `}
  >
    <div className="flex items-center gap-2">
      {Icon && <Icon className={`w-3 h-3 ${active ? 'text-white' : 'text-neutral-500 group-hover:text-red-600'}`} />}
      {label}
    </div>
    {/* Corner accents */}
    <div className={`absolute top-0 left-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
    <div className={`absolute bottom-0 right-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
  </button>
);


const CodingChallengesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showBackToTop && window.pageYOffset > 400) setShowBackToTop(true);
      else if (showBackToTop && window.pageYOffset <= 400) setShowBackToTop(false);
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showBackToTop]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allPlatformNames = useMemo(() => ["All", ...platforms.map(p => p.name)], []);
  const platformMap = useMemo(() => new Map(platforms.map(p => [p.name, p])), []);


  const filteredContests = useMemo(() => {
    return upcomingContests.filter(contest => {
        const matchesPlatform = selectedPlatform === "All" || contest.platform === selectedPlatform;
        const matchesSearch =
            !searchTerm ||
            contest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contest.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contest.date.toLowerCase().includes(searchTerm.toLowerCase());
        
        return matchesPlatform && matchesSearch;
    });
  }, [selectedPlatform, searchTerm]);
  
  // Helper to toggle platform filter
  const handlePlatformClick = (platformName: string) => {
    setSelectedPlatform(prev => (prev === platformName ? "All" : platformName));
  };


  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-red-900 selection:text-white flex flex-col">
      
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
               <span className="text-red-600">Contests</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Contests</span>
                <span className="text-sm font-bold text-white font-mono">{upcomingContests.length}</span>
             </div>
             <div className="w-px h-8 bg-white/10 hidden md:block" />
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
             </div>
          </div>
        </div>
      </header>

      {/* 2. CONTROL DECK (Filters & Search) */}
      <div className="bg-neutral-900/50 border-b border-white/10 sticky top-16 z-40 backdrop-blur-sm">
         <div className="max-w-[1920px] mx-auto px-6 py-4">
            <div className="flex flex-col xl:flex-row gap-6 justify-between items-start xl:items-center">
               
               {/* Search Module */}
               <div className="relative w-full xl:w-96 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <Search className="w-4 h-4 text-red-600 group-focus-within:animate-pulse" />
                  </div>
                  <input 
                     type="text" 
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     placeholder="SEARCH_CHALLENGES..." 
                     className="w-full bg-black border border-white/20 py-2.5 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-red-600 transition-colors uppercase placeholder:text-neutral-700"
                  />
               </div>

               {/* Filter Array (Pills for Platforms) */}
               <div className="flex flex-wrap gap-3 items-center w-full xl:w-auto">
                  <div className="flex items-center gap-2 mr-4">
                     <Filter className="w-3 h-3 text-neutral-500" />
                     <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Platform_Matrix:</span>
                  </div>
                  
                  {/* Quick Platform Toggles (Top 4) */}
                  {['All', 'LeetCode', 'HackerRank', 'Codeforces'].map(platform => (
                     <FilterPill 
                        key={platform} 
                        label={platform} 
                        active={selectedPlatform === platform} 
                        onClick={() => handlePlatformClick(platform)} 
                        icon={platformMap.get(platform)?.icon || Globe}
                     />
                  ))}
               </div>
            </div>
            
            {/* Active Filters Display */}
            {selectedPlatform !== 'All' && (
               <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                  <span className="text-[10px] font-mono text-red-600 uppercase tracking-widest flex items-center gap-2 mr-2">
                     <Hash className="w-3 h-3" /> Active_Filter:
                  </span>
                  
                  {/* Display Platform Filter */}
                  <button 
                       onClick={() => setSelectedPlatform('All')}
                       className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                  >
                      PLATFORM:{selectedPlatform.toUpperCase()} <XCircle className="w-3 h-3" />
                  </button>

                  <button 
                     onClick={() => { setSearchTerm(""); setSelectedPlatform('All'); }}
                     className="ml-auto text-[10px] font-mono text-neutral-500 hover:text-white underline decoration-dashed uppercase"
                  >
                     Reset_All
                  </button>
               </div>
            )}
         </div>
      </div>

      <main className="flex-1 w-full relative">
        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-[1920px] mx-auto p-6">
            
            <p className="text-sm text-neutral-500 font-mono mb-6 uppercase tracking-wider">
                Showing {filteredContests.length} upcoming protocols.
            </p>

            {/* Premium Call to Action (Themed) */}
            <div 
                className="group relative bg-neutral-900 border border-red-600/50 shadow-red-900/50 mb-8 flex flex-col md:flex-row items-center justify-between p-6 hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
                {/* Hover Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                
                <div className="flex items-center gap-4 relative z-10">
                    <Link2 size={40} className="text-red-600"/>
                    <div>
                        <h3 className="font-bold text-lg text-white font-mono">CONNECT_PROFILE_PROTOCOL</h3>
                        <p className="text-sm text-neutral-400 font-mono">TRACK YOUR RATING AND GLOBAL RANKINGS.</p>
                    </div>
                </div>
                <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-widest mt-4 md:mt-0 w-full md:w-auto flex-shrink-0 relative z-10">
                    <a href="https://dhrc-tools.vercel.app/" target="_blank" rel="noopener noreferrer"><ExternalLink className="w-3 h-3 mr-2"/> EXECUTE_CONNECTION</a>
                </Button>
                 {/* Corner Decors */}
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
            </div>

            {/* Contests Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredContests.map((contest, index) => {
                    const platformInfo = platformMap.get(contest.platform);
                    const Icon = platformInfo ? platformInfo.icon : Trophy;
                    return (
                      <a 
                          href={contest.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="block" 
                          key={index}
                      >
                        <div 
                            className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                        >
                            {/* Hover Holographic Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                            
                            <div className="p-5 flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="bg-neutral-900 p-3 rounded-sm border border-white/10 group-hover:border-red-600 transition-colors">
                                        <Icon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-base leading-snug group-hover:text-red-500 transition-colors">{contest.name}</h3>
                                        <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">PLATFORM: {contest.platform}</p>
                                    </div>
                                </div>
                                
                                <div className='flex flex-col items-end'>
                                    <span className='text-[10px] font-mono uppercase tracking-widest text-white flex items-center gap-1'>
                                        <Clock className='w-3 h-3 text-red-600' /> {contest.date.split(',')[0]}
                                    </span>
                                    <ExternalLink className="w-4 h-4 text-neutral-600 group-hover:text-red-400 transition-colors flex-shrink-0 mt-1" />
                                </div>
                            </div>

                            {/* Corner Decors */}
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                        </div>
                      </a>
                    );
                })}

                {filteredContests.length === 0 && (
                  <div className="lg:col-span-2 w-full h-[30vh] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-sm">
                    <Trophy className="w-16 h-16 text-red-900/50 mb-6 animate-pulse" />
                    <h3 className="text-xl font-mono text-red-600 uppercase tracking-widest mb-2">Null_Protocols</h3>
                    <p className="text-neutral-500 text-sm font-mono">No matching contests found for current parameters.</p>
                    <Button 
                        onClick={() => { setSearchTerm(""); setSelectedPlatform('All'); }}
                        variant="outline" 
                        className="mt-6 border-red-600 text-red-600 bg-black/50 hover:bg-red-600 hover:text-white"
                    >
                        Reset Parameters
                    </Button>
                  </div>
                )}
            </div>
        </div>
      </main>

       {showBackToTop && (
        <Button 
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 h-12 w-12 rounded-sm bg-red-600/90 p-3 text-white shadow-lg shadow-red-900/50 transition-transform duration-200 ease-in-out hover:bg-red-600 hover:scale-105 hover:shadow-red-600/70 z-50"
          aria-label="Go to top"
        >
          <ArrowUp className="h-6 w-6 animate-pulse" />
        </Button>
      )}

      <Footer /> 
    </div>
  );
};

export default CodingChallengesPage;