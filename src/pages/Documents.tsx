import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
    BookOpen, List, PlayCircle, Users, ExternalLink, Code, Server, Database, Cloud, Smartphone, BrainCircuit, ArrowUp, Terminal, ArrowUpRight, Hash
} from "lucide-react";
import clsx from 'clsx'; 

// --- Main Data Structure (Expanded for richer content) ---
const docCategories = [
    {
        category: "Frontend Frameworks",
        refId: "frontend-frameworks",
        icon: Code,
        technologies: [
            { name: "React", description: "A JavaScript library for building user interfaces.", links: [{ type: "Official Docs", url: "https://react.dev/", icon: BookOpen }, { type: "Tutorial", url: "https://react.dev/learn", icon: PlayCircle }, { type: "API Reference", url: "https://react.dev/reference/react", icon: List }] },
            { name: "Vue.js", description: "The progressive JavaScript framework for building web UIs.", links: [{ type: "Official Docs", url: "https://vuejs.org/", icon: BookOpen }, { type: "Tutorial", url: "https://vuejs.org/guide/introduction.html", icon: PlayCircle }, { type: "API Reference", url: "https://vuejs.org/api/", icon: List }] },
            { name: "Angular", description: "A platform for building mobile and desktop web applications.", links: [{ type: "Official Docs", url: "https://angular.io/", icon: BookOpen }, { type: "Tutorial", url: "https://angular.io/tutorial", icon: PlayCircle }, { type: "API Reference", url: "https://angular.io/api", icon: List }] },
            { name: "Svelte", description: "A radical new approach to building user interfaces.", links: [{ type: "Official Docs", url: "https://svelte.dev/", icon: BookOpen }, { type: "Tutorial", url: "https://svelte.dev/tutorial", icon: PlayCircle }, { type: "API Reference", url: "https://svelte.dev/docs", icon: List }] },
            { name: "SolidJS", description: "A declarative, efficient, and flexible JavaScript library for building user interfaces.", links: [{ type: "Official Docs", url: "https://www.solidjs.com/", icon: BookOpen }, { type: "Tutorial", url: "https://www.solidjs.com/guide/getting-started", icon: PlayCircle }, { type: "GitHub", url: "https://github.com/solidjs/solid", icon: List }] },
        ]
    },
    {
        category: "Backend Technologies",
        refId: "backend-tech",
        icon: Server,
        technologies: [
            { name: "Node.js", description: "An asynchronous event-driven JavaScript runtime.", links: [{ type: "Official Docs", url: "https://nodejs.org/en/docs", icon: BookOpen }, { type: "Guides", url: "https://nodejs.org/en/docs/guides", icon: PlayCircle }, { type: "API Reference", url: "https://nodejs.org/api/", icon: List }] },
            { name: "Python", description: "A versatile language for web dev, data science, and more.", links: [{ type: "Official Docs", url: "https://docs.python.org/3/", icon: BookOpen }, { type: "Tutorial", url: "https://docs.python.org/3/tutorial/index.html", icon: PlayCircle }, { type: "Community", url: "https://www.python.org/community/", icon: Users }] },
            { name: "Go", description: "A statically typed, compiled language developed by Google.", links: [{ type: "Official Docs", url: "https://go.dev/doc/", icon: BookOpen }, { type: "Tour", url: "https://go.dev/tour/welcome/1", icon: PlayCircle }, { type: "Packages", url: "https://pkg.go.dev/", icon: List }] },
            { name: "Rust", description: "A language for performance and safety, especially concurrent code.", links: [{ type: "Official Docs", url: "https://doc.rust-lang.org/", icon: BookOpen }, { type: "The Book", url: "https://doc.rust-lang.org/book/", icon: PlayCircle }, { type: "Crates.io", url: "https://crates.io/", icon: List }] },
            { name: "Java", description: "An object-oriented, class-based language designed to be portable.", links: [{ type: "Official Docs", url: "https://docs.oracle.com/en/java/", icon: BookOpen }, { type: "Tutorials", url: "https://dev.java/learn/", icon: PlayCircle }, { type: "API", url: "https://docs.oracle.com/en/java/javase/20/docs/api/index.html", icon: List }] },
        ]
    },
    {
        category: "DevOps & Cloud",
        refId: "devops-cloud",
        icon: Cloud,
        technologies: [
            { name: "AWS", description: "The most comprehensive and broadly adopted cloud platform.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Solutions", url: "#", icon: List }, { type: "Training", url: "#", icon: PlayCircle }] },
            { name: "Docker", description: "Platform for developing, shipping, and running containers.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Hub", url: "#", icon: List }, { type: "Tutorials", url: "#", icon: PlayCircle }] },
            { name: "Kubernetes", description: "An open-source container orchestration system.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Concepts", url: "#", icon: List }, { type: "Tutorials", url: "#", icon: PlayCircle }] },
            { name: "Terraform", description: "Infrastructure as code software tool from HashiCorp.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Registry", url: "#", icon: List }, { type: "CLI", url: "#", icon: List }] },
            { name: "Azure", description: "Microsoft's cloud computing service for building and managing applications.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Modules", url: "#", icon: List }, { type: "Training", url: "#", icon: PlayCircle }] },
        ]
    },
    {
        category: "Databases",
        refId: "databases",
        icon: Database,
        technologies: [
            { name: "PostgreSQL", description: "A powerful, open source object-relational database system.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Tutorial", url: "#", icon: PlayCircle }, { type: "API", url: "#", icon: List }] },
            { name: "MongoDB", description: "A non-relational document database for modern applications.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "University", url: "#", icon: PlayCircle }, { type: "Community", url: "#", icon: Users }] },
            { name: "MySQL", description: "The world's most popular open source database.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Manual", url: "#", icon: List }, { type: "Tutorials", url: "#", icon: PlayCircle }] },
            { name: "Redis", description: "An open-source, in-memory data structure store, used as a database, cache, and message broker.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Commands", url: "#", icon: List }, { type: "Guides", url: "#", icon: PlayCircle }] },
            { name: "Cassandra", description: "A free and open-source, distributed, wide-column NoSQL database.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Guides", url: "#", icon: PlayCircle }, { type: "Community", url: "#", icon: Users }] },
        ]
    },
    {
        category: "AI/ML/Data Science",
        refId: "ai-ml-data",
        icon: BrainCircuit,
        technologies: [
            { name: "TensorFlow", description: "An end-to-end open-source platform for machine learning.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Tutorials", url: "#", icon: PlayCircle }, { type: "API Reference", url: "#", icon: List }] },
            { name: "PyTorch", description: "An open-source machine learning framework that accelerates the path from research prototyping to production deployment.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Tutorials", url: "#", icon: PlayCircle }, { type: "API Reference", url: "#", icon: List }] },
            { name: "Pandas", description: "A fast, powerful, flexible and easy to use open source data analysis and manipulation tool.", links: [{ type: "Official Docs", url: "#", icon: BookOpen }, { type: "Tutorials", url: "#", icon: PlayCircle }, { type: "API Reference", url: "#", icon: List }] },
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
        }, { rootMargin: '-20% 0px -80% 0px' }); 

        return () => {
            if (observer.current) {
                observer.current.disconnect();
            }
        };
    }, [setActiveId]);

    return observer;
};

const DocumentationPage = () => {
    const [activeId, setActiveId] = useState(docCategories[0].refId);
    const [showBackToTop, setShowBackToTop] = useState(false);
    
    // Create Refs using useMemo and createRef pattern
    const sectionRefs = useMemo(() => docCategories.reduce((acc, value) => {
        acc[value.refId] = React.createRef();
        return acc;
    }, {} as Record<string, React.RefObject<HTMLDivElement>>), []);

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

    const totalTech = docCategories.reduce((sum, cat) => sum + cat.technologies.length, 0);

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
                           <span className="text-red-600">Docs</span>
                        </div>
                    </div>

                    {/* Right: Global Stats */}
                    <div className="flex items-center gap-6">
                         <div className="hidden md:flex flex-col items-end">
                            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Protocols</span>
                            <span className="text-sm font-bold text-white font-mono">{totalTech}</span>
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
                                <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-3 border-b border-white/10 pb-2">DOC_CATALOG_NAV</h3>
                                <div className='max-h-[70vh] overflow-y-auto'>
                                  {docCategories.map(cat => (
                                      <button
                                          key={cat.refId}
                                          onClick={() => handleNav(sectionRefs[cat.refId])}
                                          className={`w-full text-left px-3 py-2 text-xs font-mono uppercase tracking-widest transition-colors border-l-2 flex items-center gap-2
                                              ${activeId === cat.refId
                                                ? 'bg-red-600/20 text-red-400 border-red-600'
                                                : 'text-neutral-400 border-transparent hover:bg-neutral-800 hover:text-white hover:border-white/20'
                                              }`
                                          }
                                      >
                                         <cat.icon className="w-4 h-4 flex-shrink-0" />
                                         <span className='opacity-80'>{cat.category.toUpperCase().replace(/\s/g, '_')}</span>
                                      </button>
                                  ))}
                                </div>
                            </div>
                        </aside>

                        {/* Main Documentation Listings */}
                        <main className="md:col-span-3 space-y-16">
                            
                            {/* Overall Header */}
                            <div className="p-4 bg-black/50 border border-white/10 rounded-sm">
                                <p className="text-sm font-mono text-neutral-400">ACCESS_STATUS: {activeId.toUpperCase().replace('-', '_')}_PROTOCOL_ACTIVE</p>
                            </div>

                            {docCategories.map((category) => (
                                <section key={category.refId} id={category.refId} ref={sectionRefs[category.refId]} className="scroll-mt-24">
                                    <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-4 border-l-4 border-red-600 pl-3">
                                        // MODULE_{category.category.toUpperCase().replace(/\s/g, '_')}
                                    </h2>
                                    
                                    {/* Tech Grid (Themed Card Style) */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        {category.technologies.map(tech => (
                                            <div 
                                                key={tech.name} 
                                                className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                                            >
                                                {/* Hover Holographic Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                                                
                                                <div className="p-5 flex flex-col relative z-10">
                                                    
                                                    <div className="flex items-center gap-4 mb-3">
                                                        {/* Replaced Logo with Themed Text Initial Block */}
                                                        <div className="w-8 h-8 bg-neutral-900 border border-white/10 flex items-center justify-center text-red-600 group-hover:text-white transition-colors text-lg font-bold font-mono">
                                                            {tech.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white font-mono leading-tight group-hover:text-red-500 transition-colors">{tech.name.toUpperCase()}</h3>
                                                            <p className="text-xs text-neutral-500 font-mono mt-1">{category.category.toUpperCase().replace(/\s/g, '_')}</p>
                                                        </div>
                                                    </div>

                                                    <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-2 font-mono border-l-2 border-white/10 pl-3">
                                                        {tech.description}
                                                    </p>

                                                    <div className="mt-4 space-y-2 pt-3 border-t border-white/10">
                                                        <h4 className="text-[10px] font-mono uppercase text-neutral-500 mb-2 flex items-center gap-1">
                                                            <Hash className='w-3 h-3' /> DOCUMENTATION_PROTOCOLS:
                                                        </h4>
                                                        {tech.links.map(link => (
                                                            <a href={link.url} target="_blank" rel="noopener noreferrer" key={link.type} 
                                                                className="group/link flex items-center justify-between px-3 py-2 bg-neutral-900/50 rounded-sm border border-neutral-800 hover:border-red-600/50 transition-colors"
                                                            >
                                                                <div className="flex items-center gap-3">
                                                                    <link.icon className="w-3 h-3 text-neutral-500 group-hover/link:text-red-400" />
                                                                    <span className="text-[10px] font-mono uppercase text-neutral-300 group-hover/link:text-white transition-colors">{link.type.toUpperCase().replace(/\s/g, '_')}</span>
                                                                </div>
                                                                <ArrowUpRight className="w-3 h-3 text-neutral-600 group-hover/link:text-red-400 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                                            </a>
                                                        ))}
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

export default DocumentationPage;