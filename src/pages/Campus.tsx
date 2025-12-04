import React, { useRef, useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
    Home, ArrowLeft, BookOpen, FileText, Beaker, PenTool, Award, Code, Users, Download, ArrowUp, Terminal, Activity, ArrowUpRight, Hash, Clock
} from "lucide-react";
import clsx from 'clsx';

// --- Data (Unchanged - Resource count is used as 'files') ---
const academicYears = [
    {
      year: "First Year",
      refId: "first-year",
      accentColor: "border-emerald-500", // Used for the left border
      description: "Foundation subjects and basic engineering concepts",
      driveLink: "https://drive.google.com/drive/folders/1hvUXtsjpxLre6jtHR5UFbH2IMBAP2ZDT",
      subjects: ["Mathematics", "Physics", "Chemistry", "Programming", "Engineering Drawing"],
      resources: [
        { name: "Lab Notes", count: 25, description: "Physics, Chemistry & Programming labs" },
        { name: "Lab Records", count: 30, description: "Complete lab record formats" },
        { name: "Assignments", count: 40, description: "Solved assignments for all subjects" },
        { name: "Previous Year Papers", count: 80, description: "Last 5 years solved papers" },
        { name: "Micro Projects", count: 15, description: "Small projects for skill building" },
        { name: "Subject Notes", count: 50, description: "Comprehensive notes for all subjects" },
      ]
    },
    {
      year: "Second Year",
      refId: "second-year",
      accentColor: "border-blue-500",
      description: "Core engineering subjects and programming fundamentals",
      driveLink: "https://drive.google.com/drive/folders/1VuZAozNvWES5agsAdfto2sG8_aBRdKj4",
      subjects: ["Data Structures", "Digital Electronics", "DBMS", "Computer Organization", "OOP"],
      resources: [
        { name: "Lab Notes", count: 35, description: "DSA, DBMS & Digital Electronics labs" },
        { name: "Lab Records", count: 42, description: "Programming and circuit lab records" },
        { name: "Assignments", count: 55, description: "Coding assignments and problem sets" },
        { name: "Previous Year Papers", count: 95, description: "Exam papers with detailed solutions" },
        { name: "Micro Projects", count: 22, description: "Web and database projects" },
        { name: "Subject Notes", count: 65, description: "Core CS subjects notes" },
      ]
    },
    {
      year: "Third Year",
      refId: "third-year",
      accentColor: "border-purple-500",
      description: "Advanced topics and specialization subjects",
      driveLink: "https://drive.google.com/drive/folders/1yYfCuRWI8Jv-MZx9S_5wiScvEqj69kJt",
      subjects: ["Software Engineering", "Computer Networks", "OS", "Web Dev", "AI/ML"],
      resources: [
        { name: "Lab Notes", count: 45, description: "Advanced programming & networking labs" },
        { name: "Lab Records", count: 50, description: "System programming and network labs" },
        { name: "Assignments", count: 65, description: "Complex programming assignments" },
        { name: "Previous Year Papers", count: 110, description: "Advanced subject question papers" },
        { name: "Micro Projects", count: 28, description: "Full-stack and AI/ML projects" },
        { name: "Subject Notes", count: 75, description: "Advanced CS concepts" },
      ]
    },
    {
      year: "Fourth Year",
      refId: "fourth-year",
      accentColor: "border-red-500",
      description: "Final year projects and industry preparation",
      driveLink: "#",
      subjects: ["Capstone Project", "Blockchain", "Cloud Computing", "DevOps"],
      resources: [
        { name: "Project Reports", count: 30, description: "Sample final year project reports" },
        { name: "Research Papers", count: 40, description: "Key papers for literature survey" },
        { name: "Interview Prep", count: 50, description: "Company-specific interview notes" },
        { name: "Placement Papers", count: 120, description: "Previous years' placement papers" },
      ]
    }
];

// --- Custom Hook for observing section visibility ---
const useIntersectionObserver = (setActiveId) => {
    const observer = useRef(null);
    useEffect(() => {
        observer.current = new IntersectionObserver((entries) => {
            const visibleSection = entries.find((entry) => entry.isIntersecting)?.target;
            if (visibleSection) setActiveId(visibleSection.id);
        }, { rootMargin: '-20% 0px -80% 0px' });
        return () => observer.current?.disconnect();
    }, [setActiveId]);
    return observer;
};

const CampusNotesPage = () => {
  const [activeId, setActiveId] = useState(academicYears[0].refId);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  const sectionRefs = academicYears.reduce((acc, value) => {
    acc[value.refId] = useRef(null);
    return acc;
  }, {} as Record<string, React.RefObject<HTMLDivElement>>);

  const observer = useIntersectionObserver(setActiveId);

  useEffect(() => {
      Object.values(sectionRefs).forEach(ref => {
          if (ref.current && observer.current) observer.current.observe(ref.current);
      });
      return () => {
          Object.values(sectionRefs).forEach(ref => {
              if (ref.current && observer.current) observer.current.unobserve(ref.current);
          });
      };
  }, [sectionRefs, observer]);

  const handleNav = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  
  useEffect(() => {
    const checkScrollTop = () => setShowBackToTop(window.pageYOffset > 400);
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const totalResources = academicYears.reduce((sum, year) => sum + year.resources.reduce((s, res) => s + res.count, 0), 0);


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
               <span className="text-red-600">Campus_Notes</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Files</span>
                <span className="text-sm font-bold text-white font-mono">{totalResources.toLocaleString()}</span>
             </div>
             <div className="w-px h-8 bg-white/10 hidden md:block" />
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full relative">
         {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-[1920px] mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Themed Sidebar Navigation */}
            <aside className="md:col-span-1 h-fit">
              <div className="sticky top-20 bg-neutral-900/50 border border-white/10 p-4 space-y-2">
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-3 border-b border-white/10 pb-2">ACADEMIC_YEARS</h3>
                  <div className='max-h-[70vh] overflow-y-auto'>
                      {academicYears.map(year => (
                          <button
                              key={year.refId}
                              onClick={() => handleNav(sectionRefs[year.refId])}
                              className={`w-full text-left px-3 py-2 text-xs font-mono uppercase tracking-widest transition-colors border-l-2
                                  ${activeId === year.refId
                                    ? 'bg-red-600/20 text-red-400 border-red-600'
                                    : 'text-neutral-400 border-transparent hover:bg-neutral-800 hover:text-white hover:border-white/20'
                                  }`
                              }
                          >
                              {year.year.toUpperCase().replace(/\s/g, '_')}
                          </button>
                      ))}
                  </div>
              </div>
            </aside>

            {/* Main Content Sections */}
            <main className="md:col-span-3 space-y-16">
              {academicYears.map((yearData) => (
                <section key={yearData.refId} id={yearData.refId} ref={sectionRefs[yearData.refId]} className="scroll-mt-24">
                  
                    {/* NEW: Year Header Block (High-Contrast Frame) */}
                    <div className={`bg-black/50 border border-white/10 rounded-sm p-5 shadow-lg shadow-red-900/20 mb-6 relative overflow-hidden ${yearData.accentColor.replace('border', 'border-l-4')}`}>
                        <div className="flex flex-col sm:flex-row justify-between sm:items-start">
                            <div>
                                <h2 className="text-3xl font-mono font-bold mb-1 text-red-400 uppercase tracking-widest">{yearData.year.toUpperCase().replace(/\s/g, '_')}</h2>
                                <p className="text-xs font-mono text-neutral-400 max-w-lg border-l-2 border-white/10 pl-2">{yearData.description}</p>
                            </div>
                            <Button asChild className="bg-red-600 hover:bg-red-700 text-white mt-4 sm:mt-0 font-bold text-[10px] uppercase tracking-widest flex-shrink-0">
                                <a href={yearData.driveLink} target="_blank" rel="noopener noreferrer">ACCESS_DRIVE <ArrowUpRight className="w-3 h-3 ml-2" /></a>
                            </Button>
                        </div>
                        
                        {/* Subjects as Themed Badges/Chips */}
                        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10">
                            {yearData.subjects.map((subject, index) => (
                                <span key={index} className="text-[9px] font-mono uppercase px-2 py-0.5 border border-white/10 text-neutral-500 bg-neutral-900">
                                    {subject.toUpperCase().replace(/\s/g, '_')}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* NEW: Resource Data Block Grid (Horizontal, Fragmented Look) */}
                    <div className="grid grid-cols-1 gap-4">
                        {yearData.resources.map((resource, index) => {
                            const ResourceIcon = index % 3 === 0 ? BookOpen : index % 3 === 1 ? FileText : Award; // Cycle through a few generic icons
                            return (
                                <div key={resource.name} className="group relative bg-black border border-white/10 flex items-center justify-between p-4 hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden">
                                    {/* Hover Holographic Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/5 to-red-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                                    
                                    <div className='flex items-center gap-4 relative z-10'>
                                        {/* Stylized Icon/ID Block */}
                                        <div className='w-10 h-10 bg-neutral-900 border border-white/10 flex items-center justify-center text-red-600 group-hover:text-white transition-colors flex-shrink-0'>
                                            <ResourceIcon className='w-5 h-5' />
                                        </div>
                                        
                                        <div>
                                            <p className="font-bold text-sm text-white font-mono leading-tight group-hover:text-red-400 transition-colors">{resource.name.toUpperCase().replace(/\s/g, '_')}</p>
                                            <p className="text-[10px] font-mono text-neutral-500">{resource.description.toUpperCase().slice(0, 45)}...</p>
                                        </div>
                                    </div>
                                    
                                    <div className='flex flex-col items-end relative z-10'>
                                        <span className='text-[10px] font-mono uppercase tracking-widest text-red-400'>{resource.count}+ FILES</span>
                                        <span className='text-[9px] font-mono uppercase tracking-widest text-neutral-600'>PROTOCOL_ID: {yearData.year.charAt(0)}{index + 1}</span>
                                    </div>

                                    {/* Corner Decors (Subtle) */}
                                    <div className="absolute top-0 left-0 w-1 h-1 bg-transparent group-hover:bg-white transition-colors" />
                                    <div className="absolute bottom-0 right-0 w-1 h-1 bg-transparent group-hover:bg-white transition-colors" />
                                </div>
                            );
                        })}
                    </div>
                </section>
              ))}
            </main>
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

export default CampusNotesPage;