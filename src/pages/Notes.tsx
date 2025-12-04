import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
    BookOpen, Clock, Star, ExternalLink, Download, FileText, Terminal, Activity, ArrowUp, ArrowUpRight, Hash, Code as CodeIcon
} from "lucide-react";
import clsx from 'clsx'; // Although not strictly necessary with template literals, keeping it if it was intended

// --- Data (Unchanged) ---
const noteCategories = [
    {
      category: "First Year - Foundation Subjects",
      refId: "first-year",
      notes: [
        { id: "engineering-mathematics-1", title: "Engineering Mathematics I", description: "Calculus, differential equations, and linear algebra notes.", subject: "Mathematics", pages: 45, downloads: 1250, rating: 4.8, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "Khan Academy", url: "#" }, { platform: "MIT OCW", url: "#" }] },
        { id: "physics-engineers", title: "Physics for Engineers", description: "Mechanics, thermodynamics, and electromagnetic theory.", subject: "Physics", pages: 38, downloads: 980, rating: 4.7, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "Coursera", url: "#" }, { platform: "edX", url: "#" }] },
        { id: "c-programming-notes", title: "C Programming Quick Notes", description: "Syntax, functions, pointers, and data structures in C.", subject: "Programming", pages: 28, downloads: 1450, rating: 4.9, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "Codecademy", url: "#" }, { platform: "CS50", url: "#" }] },
        { id: "engineering-drawing", title: "Engineering Drawing Basics", description: "Technical drawing, projections, and CAD fundamentals.", subject: "Drawing", pages: 25, downloads: 650, rating: 4.5, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "AutoCAD", url: "#" }] },
      ]
    },
    {
      category: "Second Year - Core Engineering",
      refId: "second-year",
      notes: [
        { id: "dsa-notes", title: "Data Structures & Algorithms", description: "Arrays, linked lists, trees, graphs, and algorithm analysis.", subject: "DSA", pages: 52, downloads: 2100, rating: 4.9, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "LeetCode", url: "#" }, { platform: "GeeksforGeeks", url: "#" }] },
        { id: "oop-notes", title: "Object-Oriented Programming", description: "OOP concepts, inheritance, polymorphism with Java/C++.", subject: "Programming", pages: 48, downloads: 1850, rating: 4.8, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "Oracle", url: "#" }] },
        { id: "dbms-notes", title: "Database Management Systems", description: "SQL, normalization, transactions, and database design.", subject: "DBMS", pages: 46, downloads: 1750, rating: 4.8, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "W3Schools", url: "#" }, { platform: "SQLBolt", url: "#" }] },
        { id: "os-concepts", title: "Operating Systems Concepts", description: "Process management, memory allocation, and file systems.", subject: "OS", pages: 48, downloads: 1620, rating: 4.7, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "MIT OCW", url: "#" }] },
      ]
    },
    {
      category: "Third Year - Advanced Topics",
      refId: "third-year",
      notes: [
        { id: "computer-networks", title: "Computer Networks", description: "OSI model, TCP/IP, routing protocols, and network security.", subject: "Networks", pages: 50, downloads: 1650, rating: 4.7, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "Cisco", url: "#" }, { platform: "Coursera", url: "#" }] },
        { id: "web-frameworks", title: "Web Framework Development", description: "React, Node.js, Express, and full-stack development.", subject: "Web Dev", pages: 62, downloads: 2250, rating: 4.9, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "React Docs", url: "#" }, { platform: "Node.js Docs", url: "#" }] },
        { id: "system-design-fundamentals", title: "System Design Fundamentals", description: "Scalability, microservices, and distributed systems.", subject: "System Design", pages: 52, downloads: 1980, rating: 4.8, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "GitHub", url: "#" }] },
        { id: "devops-cloud", title: "DevOps and Cloud Computing", description: "CI/CD, containerization, AWS, and deployment strategies.", subject: "DevOps", pages: 50, downloads: 1820, rating: 4.8, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "AWS", url: "#" }, { platform: "Docker", url: "#" }] },
      ]
    },
    {
      category: "Fourth Year - Specialization",
      refId: "fourth-year",
      notes: [
        { id: "ml-fundamentals", title: "Machine Learning Fundamentals", description: "Supervised learning, neural networks, and model evaluation.", subject: "ML/AI", pages: 65, downloads: 2850, rating: 4.9, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "Coursera", url: "#" }, { platform: "Kaggle", url: "#" }] },
        { id: "blockchain-tech", title: "Blockchain Technology", description: "Cryptocurrency, smart contracts, and distributed ledgers.", subject: "Blockchain", pages: 48, downloads: 1650, rating: 4.7, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "Ethereum", url: "#" }] },
        { id: "deep-learning-ai", title: "Deep Learning and AI", description: "Neural networks, computer vision, and NLP.", subject: "AI", pages: 70, downloads: 2450, rating: 4.9, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "DeepLearning.AI", url: "#" }] },
        { id: "big-data-analytics", title: "Big Data Analytics", description: "Hadoop, Spark, data processing, and analytics frameworks.", subject: "Big Data", pages: 55, downloads: 1880, rating: 4.6, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "Coursera", url: "#" }] },
      ]
    },
    {
      category: "Interview Preparation",
      refId: "interview-prep",
      notes: [
        { id: "technical-interview", title: "Technical Interview Questions", description: "Coding problems, system design, and technical discussions.", subject: "Interview", pages: 85, downloads: 3250, rating: 4.9, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "LeetCode", url: "#" }, { platform: "InterviewBit", url: "#" }] },
        { id: "resume-building", title: "Resume Building Guide", description: "Professional resume templates and writing strategies.", subject: "Career", pages: 25, downloads: 2150, rating: 4.7, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "Canva", url: "#" }] },
        { id: "aptitude-test", title: "Aptitude Test Preparation", description: "Quantitative, logical reasoning, and verbal ability.", subject: "Aptitude", pages: 68, downloads: 2850, rating: 4.8, lastUpdated: "Jan 2025", resourceLinks: [{ platform: "IndiaBIX", url: "#" }] },
        { id: "hr-interview", title: "HR Interview Questions", description: "Behavioral questions and professional communication.", subject: "HR", pages: 32, downloads: 1950, rating: 4.6, lastUpdated: "Dec 2024", resourceLinks: [{ platform: "Glassdoor", url: "#" }] },
      ]
    }
];

// --- Custom Hook for observing section visibility ---
const useIntersectionObserver = (setActiveId) => {
    const observer = useRef(null);

    useEffect(() => {
        observer.current = new IntersectionObserver((entries) => {
            const visibleSection = entries.find((entry) => entry.isIntersecting)?.target;
            if (visibleSection) {
                setActiveId(visibleSection.id);
            }
        }, { rootMargin: '-20% 0px -80% 0px' }); // Trigger when section is in the middle of the screen

        return () => {
            if (observer.current) {
                observer.current.disconnect();
            }
        };
    }, [setActiveId]);

    return observer;
};


const NotesPage = () => {
  const [activeId, setActiveId] = useState(noteCategories[0].refId);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  const sectionRefs = useMemo(() => noteCategories.reduce((acc, value) => {
    // Corrected to assign an actual ref object to the map
    acc[value.refId] = React.createRef();
    return acc;
  }, {} as Record<string, React.RefObject<HTMLDivElement>>), []); // Added useMemo and fixed initial assignment

  const observer = useIntersectionObserver(setActiveId);

  useEffect(() => {
      Object.values(sectionRefs).forEach((ref) => {
          if (ref.current && observer.current) {
              observer.current.observe(ref.current);
          }
      });
      return () => {
          Object.values(sectionRefs).forEach((ref) => {
              if (ref.current && observer.current) {
                  observer.current.unobserve(ref.current);
              }
          });
      };
  }, [sectionRefs, observer]);

  const handleNav = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  
  // Back to Top Logic
  useEffect(() => {
    const checkScrollTop = () => {
      setShowBackToTop(window.pageYOffset > 400);
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalNotes = useMemo(() => noteCategories.reduce((sum, cat) => sum + cat.notes.length, 0), []);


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
               <span className="text-red-600">Notes</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Files</span>
                <span className="text-sm font-bold text-white font-mono">{totalNotes}</span>
             </div>
             <div className="w-px h-8 bg-white/10 hidden md:block" />
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
             </div>
          </div>
        </div>
      </header>
      
      {/* 2. MAIN CONTENT AREA with SIDEBAR NAV */}
      <main className="flex-1 w-full relative">
        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-[1920px] mx-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Themed Sidebar Navigation */}
            <aside className="md:col-span-1 h-fit">
                <div className="sticky top-20 bg-neutral-900/50 border border-white/10 p-4 space-y-2">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-3 border-b border-white/10 pb-2">SUBJECT_CATALOG</h3>
                    <div className='max-h-[70vh] overflow-y-auto'>
                      {noteCategories.map(category => (
                          <button
                              key={category.refId}
                              onClick={() => handleNav(sectionRefs[category.refId])}
                              className={`w-full text-left px-3 py-2 text-xs font-mono uppercase tracking-widest transition-colors border-l-2
                                  ${activeId === category.refId
                                    ? 'bg-red-600/20 text-red-400 border-red-600'
                                    : 'text-neutral-400 border-transparent hover:bg-neutral-800 hover:text-white hover:border-white/20'
                                  }`
                              }
                          >
                             <span className='opacity-80'>{category.category.toUpperCase().replace(/\s/g, '_')}</span>
                             <span className='float-right opacity-50'>[{category.notes.length}]</span>
                          </button>
                      ))}
                    </div>
                </div>
            </aside>

            {/* Main Note Listings */}
            <main className="md:col-span-3 space-y-16">
              
              {/* Overall Header */}
              <div className="p-4 bg-black/50 border border-white/10 rounded-sm">
                  <p className="text-sm font-mono text-neutral-400">ACCESS_STATUS: {activeId.toUpperCase().replace('-', '_')}_PROTOCOL_ACTIVE</p>
              </div>

              {noteCategories.map((category) => (
                <section key={category.refId} id={category.refId} ref={sectionRefs[category.refId]} className="scroll-mt-24">
                  <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-4 border-l-4 border-red-600 pl-3">
                      // {category.category.toUpperCase().replace(/\s/g, '_')}
                  </h2>
                  
                  {/* Notes Grid (Themed Card Style) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {category.notes.map((note) => (
                      <div 
                          key={note.id} 
                          className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                      >
                          {/* Hover Holographic Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                          
                          {/* Top Bar: Subject & Last Updated */}
                          <div className="flex justify-between items-center p-5 border-b border-white/5 bg-neutral-900/20 relative z-10">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 border border-red-600/50 px-2 py-0.5">
                                  SUBJECT: {note.subject}
                              </span>
                              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-600">
                                  UPDATED: {note.lastUpdated}
                              </span>
                          </div>

                          {/* Main Data Block */}
                          <div className="p-5 flex-grow flex flex-col relative z-10">
                              <h3 className="font-bold text-white text-base leading-snug mb-1 group-hover:text-red-500 transition-colors line-clamp-2">
                                  {note.title}
                              </h3>
                              <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-3 font-mono border-l-2 border-white/10 pl-3">
                                  {note.description}
                              </p>
                              
                              {/* External Resources List (Themed) */}
                              <div className="mb-4 pt-3 border-t border-white/5">
                                  <h4 className="text-[10px] font-mono uppercase text-neutral-500 mb-2 flex items-center gap-1">
                                    <Hash className='w-3 h-3' /> EXTERNAL_LINKS:
                                  </h4>
                                  <div className="flex flex-wrap gap-2">
                                      {note.resourceLinks.map(link => (
                                        <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
                                            className="text-[9px] font-mono uppercase px-2 py-1 border border-neutral-700 text-neutral-400 bg-neutral-900 hover:border-red-600 hover:text-white transition-colors flex items-center gap-1"
                                        >
                                            {link.platform.toUpperCase().slice(0, 8)} <ExternalLink className="w-2.5 h-2.5" />
                                        </a>
                                      ))}
                                  </div>
                              </div>
                              
                              {/* Metrics & Action Button */}
                              <div className="mt-auto flex items-center justify-between text-sm text-neutral-400 pt-3 border-t border-white/10">
                                  <div className="flex items-center gap-4 text-[10px] font-mono uppercase">
                                      {/* Removed Star icon as per request */}
                                      <span className="flex items-center gap-1.5" title="Pages"><FileText className="w-3 h-3 text-neutral-500"/>{note.pages} PGS</span>
                                      <span className="flex items-center gap-1.5" title="Downloads"><Download className="w-3 h-3 text-neutral-500"/>{note.downloads.toLocaleString()} DL</span>
                                      <span className="font-bold text-yellow-500">RATING: {note.rating}</span>
                                  </div>
                                  
                                  <Link to={`/notes/${note.id}`} 
                                    className="group/btn flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white hover:text-red-500 transition-colors"
                                  >
                                    VIEW_FILE <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                  </Link>
                              </div>
                          </div>

                          {/* Corner Decors */}
                          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                      </div>
                    ))}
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

export default NotesPage;