import React, { useState, useMemo, useEffect } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, ExternalLink, Calendar, Globe, AlertTriangle, Terminal, Activity, Hash, Filter, Search, ArrowUp, ArrowUpRight, XCircle, Users,
  Building2, Landmark, FlaskConical, Rocket, Sparkles, Home // Lucide icons kept only for CONTROL DECK/Header functionality
} from "lucide-react";
import clsx from 'clsx';

// --- DATASET 1: Expanded Internship List (Icons removed, using a simple text placeholder) ---
const internships = [
    // Government & Research
    { company: "NITI Aayog", role: "Niti Aayog Internships", type: "Government", deadline: "Open monthly (1st-10th)", description: "Work with policy verticals, 6-12 weeks, analytical skills required.", url: "https://www.niti.gov.in/internship", region: "India" },
    { company: "ISRO - SDSC", role: "Satish Dhawan Space Center Internship", type: "Government/Research", deadline: "Open", description: "Satellite development, engineering/science students.", url: "https://www.isro.gov.in/Careers.html", region: "India" },
    { company: "INST", role: "Nano Science and Technology Internship", type: "Research", deadline: "Open", description: "Engineering/science, nanotechnology focus.", url: "https://www.inst.ac.in/careers/internships", region: "India" },
    { company: "CSIR CFTRI", role: "Summer Internships 2025", type: "Research", deadline: "Open", description: "Food technology, biotechnology, life sciences.", url: "https://cftri.res.in/internships", region: "India" },
    { company: "RBI", role: "RBI Internships", type: "Government", deadline: "Open", description: "Economics, finance, management, monetary policy.", url: "https://opportunities.rbi.org.in/scripts/internship.aspx", region: "India" },
    { company: "MEA", role: "Ministry of External Affairs Internships", type: "Government", deadline: "Open", description: "International relations, diplomacy, research.", url: "https://www.mea.gov.in/internship-in-mea.htm", region: "India" },
    { company: "DRDO", role: "DRDO Internships", type: "Government", deadline: "Open", description: "Defense technology, robotics, AI, engineering/science students.", url: "https://www.drdo.gov.in/careers", region: "India" },

    // Corporate
    { company: "Google India", role: "Software Engineering Intern", type: "Corporate", deadline: "Varies (Apply Early)", description: "Work on core Google products. Stipend ₹80,000-1,00,000/month.", url: "https://careers.google.com/students/", region: "India" },
    { company: "Microsoft India", role: "Research / SWE Intern", type: "Corporate", deadline: "Varies (Apply Early)", description: "Software engineering, product design, and cutting-edge research.", url: "https://careers.microsoft.com/v2/global/en/students-and-graduates.html", region: "India" },
    { company: "Amazon India", role: "SDE / Ops Intern", type: "Corporate", deadline: "Varies", description: "Operations, software development, product management. Stipend ₹60,000-80,000/month.", url: "https://www.amazon.jobs/en/teams/internships-for-students", region: "India" },
    { company: "Goldman Sachs", role: "Summer Analyst Program", type: "Corporate", deadline: "Varies", description: "Finance, investment banking, engineering, and analytical roles.", url: "https://www.goldmansachs.com/careers/students/", region: "India" },
    { company: "Infosys", role: "Infosys InStep", type: "Corporate", deadline: "Open", description: "Technology, business strategy, innovation, global exposure.", url: "https://www.infosys.com/careers/instep.html", region: "India" },
    { company: "TCS", role: "TCS Internships", type: "Corporate", deadline: "Open", description: "Software development, data analytics, AI, corporate culture.", url: "https://www.tcs.com/careers/india/entry-level", region: "India" },
    
    // Academic Research
    { company: "IIT Madras", role: "Summer Fellowship Program", type: "Research", deadline: "Feb 28, 2025", description: "Pre-final year, good CGPA, stipend INR 6000, on-campus accommodation.", url: "https://sfp.iitm.ac.in/", region: "India" },
    { company: "IIT Delhi", role: "Summer Research Fellowship", type: "Research", deadline: "Mar 15, 2025", description: "All engineering branches, stipend provided.", url: "https://owncloud.iitd.ac.in/index.php/s/Rd565g4m2x4o1iK", region: "India" },
    { company: "IIT Gandhinagar", role: "Summer Research Internship", type: "Research", deadline: "Mar 1, 2025", description: "UG/PG, no CGPA criteria, stipend INR 6000.", url: "https://srip.iitgn.ac.in/", region: "India" },
    { company: "IISc Bangalore", role: "IISc Internships", type: "Research", deadline: "Apply via cold emailing", description: "Science and engineering, good CGPA, stipend INR 5000-6000.", url: "https://www.iisc.ac.in/", region: "India" },

    // Platforms & Schemes
    { company: "AICTE Portal", role: "National Internship Portal", type: "Platform", deadline: "Ongoing", description: "Bridges academic learning and industry across various sectors.", url: "https://internship.aicte-india.org/", region: "Global" },
    { company: "Internshala", role: "Various Roles", type: "Platform", deadline: "Varies", description: "Thousands of internships listed, with paid and summer options.", url: "https://internshala.com/internships", region: "Global" },
    { company: "LinkedIn", role: "Various Roles", type: "Platform", deadline: "Varies", description: "Hundreds of summer internship jobs, network with recruiters.", url: "https://www.linkedin.com/jobs/internship-jobs/", region: "Global" },
    { company: "Wellfound (AngelList)", role: "Startup Internships", type: "Platform", deadline: "Varies", description: "Find internships at high-growth startups.", url: "https://wellfound.com/jobs", region: "Global" },
];

// --- DATASET 2: Company Career Pages (Icons removed) ---
const companyCareerPages = [
    { name: "Google", url: "https://careers.google.com/students/", status: "Hiring Interns" },
    { name: "Microsoft", url: "https://careers.microsoft.com/v2/global/en/students-and-graduates.html", status: "Hiring Interns" },
    { name: "Amazon", url: "https://amazon.jobs/en/teams/internships-for-students", status: "Jobs Open" },
    { name: "Apple", url: "https://www.apple.com/careers/us/students.html", status: "Hiring Interns" },
    { name: "Netflix", url: "https://jobs.netflix.com/search?q=intern", status: "Jobs Open" },
    { name: "Nvidia", url: "https://www.nvidia.com/en-in/about-nvidia/careers/university-recruiting/", status: "Hiring Interns" },
    { name: "Goldman Sachs", url: "https://www.goldmansachs.com/careers/students/", status: "Hiring Interns" },
    { name: "Adobe", url: "https://careers.adobe.com/us/en/students", status: "Jobs Open" },
    { name: "Atlassian", url: "https://www.atlassian.com/company/careers/students", status: "Hiring Interns" },
    { name: "Infosys", url: "https://www.infosys.com/careers/instep.html", status: "Explore Roles" },
    { name: "TCS", url: "https://www.tcs.com/careers/india/entry-level", status: "Explore Roles" },
    { name: "Y Combinator Jobs", url: "https://www.ycombinator.com/jobs", status: "Jobs Open" },
];

// --- Helper Functions (Themed) ---
const getStatusBadgeClass = (status: string) => {
    switch (status) {
        case "Hiring Interns": return 'text-emerald-400 border-emerald-600/30 bg-emerald-900/20';
        case "Jobs Open": return 'text-amber-400 border-amber-600/30 bg-amber-900/20';
        default: return 'text-neutral-500 border-neutral-700/30 bg-neutral-900/20';
    }
};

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
      {/* Retain icon for filters if needed, using a generic one like Filter */}
      {Icon && <Icon className={`w-3 h-3 ${active ? 'text-white' : 'text-neutral-500 group-hover:text-red-600'}`} />}
      {label}
    </div>
    {/* Corner accents */}
    <div className={`absolute top-0 left-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
    <div class={`absolute bottom-0 right-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
  </button>
);


const InternshipsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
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
  
  const categories = useMemo(() => ["All Categories", "Corporate", "Government", "Research", "Platform"], []);
  const regions = useMemo(() => ["All Regions", "India", "Global"], []);
  
  const filteredInternships = useMemo(() => {
    return internships.filter(internship => {
      const categoryMatch = selectedCategory === "All Categories" || internship.type === selectedCategory;
      const regionMatch = selectedRegion === "All Regions" || internship.region === selectedRegion;
      const searchMatch = 
        !searchTerm ||
        internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.role.toLowerCase().includes(searchTerm.toLowerCase());
        
      return categoryMatch && regionMatch && searchMatch;
    });
  }, [selectedCategory, selectedRegion, searchTerm]);

  // Helper to toggle pill state
  const toggleFilter = (setter, currentValue, value) => {
    setter(currentValue === value ? "All Categories" : value);
  };
  const toggleRegion = (setter, currentValue, value) => {
    setter(currentValue === value ? "All Regions" : value);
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
               <span className="text-red-600">Internships</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Listings</span>
                <span className="text-sm font-bold text-white font-mono">{internships.length}</span>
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
                     placeholder="SEARCH_COMPANY_ROLE..." 
                     className="w-full bg-black border border-white/20 py-2.5 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-red-600 transition-colors uppercase placeholder:text-neutral-700"
                  />
               </div>

               {/* Filter Array (Pills for Category & Region) */}
               <div className="flex flex-wrap gap-3 items-center w-full xl:w-auto">
                  
                  <div className="flex items-center gap-2 mr-4">
                     <Filter className="w-3 h-3 text-neutral-500" />
                     <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Type_Matrix:</span>
                  </div>
                  
                  {/* Category Toggles (All, Corporate, Gov, Research) */}
                  {categories.filter(c => c !== 'All Categories').slice(0, 3).map(category => (
                     <FilterPill 
                        key={category} 
                        label={category.toUpperCase()} 
                        active={selectedCategory === category} 
                        onClick={() => toggleFilter(setSelectedCategory, selectedCategory, category)} 
                        // Using a generic functional icon for the pill
                        icon={Briefcase} 
                     />
                  ))}

                  <div className="h-4 w-px bg-white/10 mx-2 hidden md:block" />
                  
                  <div className="flex items-center gap-2 mr-4">
                     <Globe className="w-3 h-3 text-neutral-500" />
                     <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Region_Scope:</span>
                  </div>
                  
                  {/* Region Toggles (India, Global) */}
                  {regions.filter(r => r !== 'All Regions').map(region => (
                     <FilterPill 
                        key={region} 
                        label={region.toUpperCase()} 
                        active={selectedRegion === region} 
                        onClick={() => toggleRegion(setSelectedRegion, selectedRegion, region)} 
                        icon={Globe}
                     />
                  ))}
               </div>
            </div>
            
            {/* Active Filters Display */}
            {(selectedCategory !== 'All Categories' || selectedRegion !== 'All Regions' || searchTerm) && (
               <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                  <span className="text-[10px] font-mono text-red-600 uppercase tracking-widest flex items-center gap-2 mr-2">
                     <Hash className="w-3 h-3" /> Active_Filters:
                  </span>
                  
                  {/* Display Category Filter */}
                  {selectedCategory !== 'All Categories' && (
                       <button 
                            onClick={() => setSelectedCategory('All Categories')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            TYPE:{selectedCategory.slice(0, 5).toUpperCase()} <XCircle className="w-3 h-3" />
                        </button>
                  )}

                  {/* Display Region Filter */}
                  {selectedRegion !== 'All Regions' && (
                       <button 
                            onClick={() => setSelectedRegion('All Regions')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            REGION:{selectedRegion.toUpperCase()} <XCircle className="w-3 h-3" />
                        </button>
                  )}

                  {searchTerm && (
                       <button 
                            onClick={() => setSearchTerm('')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            SEARCH <XCircle className="w-3 h-3" />
                        </button>
                  )}

                  <button 
                     onClick={() => { setSearchTerm(''); setSelectedCategory('All Categories'); setSelectedRegion('All Regions'); }}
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
          
          {/* Disclaimer Card (Themed) */}
          <div className="mb-8 bg-black border border-amber-600/50 shadow-lg shadow-amber-900/20 rounded-sm">
              <div className="p-4 flex items-start gap-4 border-l-4 border-amber-500">
                  <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                      <h3 className="font-bold text-amber-400 font-mono text-sm uppercase tracking-widest">WARNING: PROTOCOL_ADVISORY</h3>
                      <p className="text-xs text-neutral-400 font-mono mt-1">DEADLINES ARE DYNAMIC. ALWAYS VERIFY ON OFFICIAL COMPANY SITES BEFORE APPLICATION. LISTINGS ARE FOR PLANNING ONLY.</p>
                  </div>
              </div>
          </div>

          <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-4 border-l-4 border-red-600 pl-3">
              // MODULE_DIRECT_COMPANY_ACCESS
          </h2>
          <p className="text-sm font-mono text-neutral-500 mb-6">LINK DIRECTLY TO TOP-TIER CAREER SYSTEMS FOR LATEST LISTINGS.</p>
          
          {/* Top Company Career Pages (Themed Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
              {companyCareerPages.map(company => {
                  return (
                    <a href={company.url} target="_blank" rel="noopener noreferrer" key={company.name} 
                        className="group block p-4 bg-black border border-white/10 rounded-sm shadow-sm hover:border-red-600/50 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
                    >
                        {/* Corner Accent */}
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                        
                        <div className="flex items-center gap-3 mb-2 relative z-10">
                            {/* Replaced Icon with text/monochrome element */}
                            <div className="w-5 h-5 flex items-center justify-center text-red-600 group-hover:text-white transition-colors text-lg font-bold">
                                {company.name.charAt(0)}
                            </div>
                            <p className="font-bold text-sm text-white font-mono">{company.name.toUpperCase().replace(/\s/g, '_')}</p>
                        </div>
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 border ${getStatusBadgeClass(company.status)}`}>{company.status.toUpperCase().replace(/\s/g, '_')}</span>
                        <ExternalLink className="absolute bottom-2 right-2 w-3 h-3 text-neutral-600 group-hover:text-red-400 transition-colors" />
                    </a>
                  );
              })}
          </div>

          <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-4 border-l-4 border-red-600 pl-3">
              // MODULE_INTERNSHIP_DATABASE ({selectedCategory.toUpperCase().replace(/\s/g, '_')})
          </h2>
          <p className="text-sm font-mono text-neutral-500 mb-6">Displaying {filteredInternships.length} of {internships.length} opportunities.</p>
          
          {/* Internship Listings Grid (Themed Card Style) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInternships.map((internship, index) => {
              // Icon is no longer defined in the data, using a generic Lucide icon for card type display
              const TypeIcon = internship.type === 'Corporate' ? Building2 : internship.type === 'Government' ? Landmark : internship.type === 'Research' ? FlaskConical : Briefcase;
              return (
                <div 
                    key={index} 
                    className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                >
                    {/* Hover Holographic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                    
                    {/* Top Bar: Company & Role Type */}
                    <div className="flex justify-between items-center p-5 border-b border-white/5 bg-neutral-900/20 relative z-10">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                            COMPANY: {internship.company.toUpperCase().replace(/\s/g, '_')}
                        </span>
                        <div className='flex items-center gap-2'>
                           {/* Using the Lucide icon based on type (no logo) */}
                           <TypeIcon className="w-4 h-4 text-neutral-700 group-hover:text-red-600 transition-colors" />
                           <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-600">{internship.type.toUpperCase()}</span>
                        </div>
                    </div>

                    {/* Main Data Block */}
                    <div className="p-5 flex-grow flex flex-col relative z-10">
                        <h3 className="font-bold text-white text-base leading-snug mb-1 group-hover:text-red-500 transition-colors line-clamp-2">
                            {internship.role}
                        </h3>
                        <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-4">
                            REGION: {internship.region}
                        </p>
                        
                        <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-3 font-mono border-l-2 border-white/10 pl-3">
                            {internship.description}
                        </p>
                        
                        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mt-auto pt-4 border-t border-white/10">
                            <span className="flex items-center gap-1.5 uppercase text-red-400"><Calendar className="w-3 h-3" /> DEADLINE: {internship.deadline}</span>
                            
                            {internship.url &&
                                <a 
                                    href={internship.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="group/btn flex items-center gap-2 font-bold uppercase tracking-widest text-white hover:text-red-500 transition-colors"
                                >
                                    ACCESS <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                </a>
                            }
                        </div>
                    </div>

                    {/* Corner Decors */}
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                </div>
              );
            })}
          </div>
          
          {/* Empty State */}
          {filteredInternships.length === 0 && (
              <div className="w-full h-[30vh] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-sm">
                <Briefcase className="w-16 h-16 text-red-900/50 mb-6 animate-pulse" />
                <h3 className="text-xl font-mono text-red-600 uppercase tracking-widest mb-2">Null_Listing</h3>
                <p className="text-neutral-500 text-sm font-mono">No matching internships found for current parameters.</p>
                <Button 
                    onClick={() => { setSearchTerm(''); setSelectedCategory('All Categories'); setSelectedRegion('All Regions'); }}
                    variant="outline" 
                    className="mt-6 border-red-600 text-red-600 bg-black/50 hover:bg-red-600 hover:text-white"
                >
                    Reset Parameters
                </Button>
              </div>
          )}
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

export default InternshipsPage;