import React, { useState, useMemo, useEffect } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists in the theme
import { Button } from "@/components/ui/button";
import { 
  BookOpen, Clock, User, ExternalLink, Search, Terminal, Activity, Hash, Filter, ChevronDown, ArrowUp, ArrowUpRight
} from "lucide-react";

// --- Data (Keeping the full list for context, showing a few as a reminder) ---
const blogPosts = [
  {
    title: "React 19 Features That Will Change How You Code",
    author: "Dan Abramov",
    readTime: "8 min read",
    category: "React",
    date: "Aug 15, 2025",
    description: "Explore the revolutionary features in React 19 including automatic batching, concurrent features, and the new use hook.",
    tags: ["React", "JavaScript", "Frontend"],
    url: "https://react.dev/blog/2024/04/25/react-19"
  },
  {
    title: "The Future of TypeScript: What's Coming in 2025",
    author: "Anders Hejlsberg",
    readTime: "12 min read",
    category: "TypeScript",
    date: "Jul 28, 2025",
    description: "A deep dive into TypeScript's roadmap with new features like explicit resource management and improved inference.",
    tags: ["TypeScript", "JavaScript", "Development"],
    url: "https://devblogs.microsoft.com/typescript/"
  },
  {
    title: "Building Scalable Applications with Next.js 15",
    author: "Vercel Team",
    readTime: "15 min read",
    category: "Next.js",
    date: "Jul 10, 2025",
    description: "Learn about Next.js 15's new features including partial prerendering, improved caching, and better developer experience.",
    tags: ["Next.js", "React", "Full-stack"],
    url: "https://nextjs.org/blog"
  },
  {
    title: "State Management in 2025: Beyond Redux",
    author: "Kent C. Dodds",
    readTime: "10 min read",
    category: "State Management",
    date: "Jun 22, 2025",
    description: "Exploring modern state management solutions including Zustand, Jotai, and the latest patterns in React.",
    tags: ["State Management", "React", "Architecture"],
    url: "https://kentcdodds.com/blog"
  },
  {
    title: "CSS Container Queries: The Game Changer",
    author: "Una Kravets",
    readTime: "9 min read",
    category: "CSS",
    date: "May 18, 2025",
    description: "How container queries are revolutionizing responsive design and component-based styling approaches.",
    tags: ["CSS", "Responsive Design", "Frontend"],
    url: "https://web.dev/new-responsive/"
  },
  {
    title: "Mastering Web Performance in 2025",
    author: "Addy Osmani",
    readTime: "14 min read",
    category: "Performance",
    date: "Apr 30, 2025",
    description: "Advanced techniques for optimizing web performance including Core Web Vitals, lazy loading, and modern bundling.",
    tags: ["Performance", "Web Vitals", "Optimization"],
    url: "https://web.dev/articles/optimize-lcp"
  },
  {
    title: "The Rise of Edge Computing in Web Development",
    author: "Guillermo Rauch",
    readTime: "11 min read",
    category: "Edge Computing",
    date: "Mar 25, 2025",
    description: "Understanding edge computing benefits and how to leverage edge functions for better user experiences.",
    tags: ["Edge Computing", "Serverless", "Performance"],
    url: "https://vercel.com/blog"
  },
  {
    title: "AI-Powered Development Tools That Actually Work",
    author: "GitHub Team",
    readTime: "13 min read",
    category: "AI Tools",
    date: "Feb 14, 2025",
    description: "A comprehensive review of AI coding assistants, automated testing tools, and productivity enhancers for developers.",
    tags: ["AI", "Developer Tools", "Productivity"],
    url: "https://github.blog/2024-01-09-github-copilot-in-2024-a-year-of-growth-and-evolution/"
  },
  {
    title: "Security Best Practices for Modern Web Apps",
    author: "Troy Hunt",
    readTime: "16 min read",
    category: "Security",
    date: "Jan 28, 2025",
    description: "Essential security practices including HTTPS, CSP, authentication patterns, and protecting against modern threats.",
    tags: ["Security", "Web Security", "Best Practices"],
    url: "https://www.troyhunt.com/"
  },
  {
    title: "The Evolution of JavaScript Frameworks in 2025",
    author: "Evan You",
    readTime: "12 min read",
    category: "JavaScript",
    date: "Jan 10, 2025",
    description: "Comparing Vue 3.4, React 19, Svelte 5, and emerging frameworks, discussing their strengths and use cases.",
    tags: ["JavaScript", "Frameworks", "Vue", "React"],
    url: "https://blog.vuejs.org/"
  }
];

// --- Custom Components & Helpers from the Reference Theme ---

const FilterPill = ({ label, active, onClick, count }: any) => (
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
      {active && <Activity className="w-3 h-3 animate-pulse" />}
      {label}
      {count !== undefined && <span className="opacity-50">[{count}]</span>}
    </div>
    {/* Corner accents */}
    <div className={`absolute top-0 left-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
    <div className={`absolute bottom-0 right-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
  </button>
);

const BlogsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // --- Scroll to Top Logic ---
  useEffect(() => {
    const checkScrollTop = () => {
      if (!showBackToTop && window.pageYOffset > 400) {
        setShowBackToTop(true);
      } else if (showBackToTop && window.pageYOffset <= 400) {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showBackToTop]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allCategories = useMemo(() => {
    return ["All", ...Array.from(new Set(blogPosts.map(p => p.category)))].sort();
  }, []);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]); // Switched searchTerm to searchQuery
  
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const regularPosts = filteredPosts.length > 1 ? filteredPosts.slice(1) : [];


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
               <span className="text-red-600">Blogs</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Articles</span>
                <span className="text-sm font-bold text-white font-mono">{blogPosts.length}</span>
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
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     placeholder="SEARCH_ARTICLES..." 
                     className="w-full bg-black border border-white/20 py-2.5 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-red-600 transition-colors uppercase placeholder:text-neutral-700"
                  />
               </div>

               {/* Filter Array */}
               <div className="flex flex-wrap gap-3 items-center w-full xl:w-auto">
                  <div className="flex items-center gap-2 mr-4">
                     <Filter className="w-3 h-3 text-neutral-500" />
                     <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Category_Filter:</span>
                  </div>
                  
                  {/* Category Filter Dropdown (Themed) */}
                  <div className="relative group">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className={`
                            appearance-none bg-black border py-2.5 pl-4 pr-8 text-xs font-mono uppercase transition-all
                            ${selectedCategory === 'All' 
                                ? 'text-neutral-500 border-white/10 hover:border-red-600/50' 
                                : 'text-red-500 border-red-600/50 bg-red-900/10'}
                            focus:outline-none cursor-pointer
                        `}
                    >
                        <option value="All" className="bg-neutral-900 text-neutral-500">
                            CATEGORY: ALL
                        </option>
                        {allCategories.filter(c => c !== 'All').map(category => (
                            <option 
                                key={category} 
                                value={category} 
                                className="bg-neutral-900 text-white"
                            >
                                {category.toUpperCase()}
                            </option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                        <ChevronDown className="w-4 h-4 text-red-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  {/* End Category Filter */}
               </div>
            </div>
            
            {/* Active Filters Display (Simplified for single filter) */}
            {selectedCategory !== 'All' && (
               <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                  <span className="text-[10px] font-mono text-red-600 uppercase tracking-widest flex items-center gap-2 mr-2">
                     <Hash className="w-3 h-3" /> Active_Filter:
                  </span>
                  
                  <button 
                       onClick={() => setSelectedCategory('All')}
                       className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                  >
                      CAT:{selectedCategory.slice(0, 5).toUpperCase()} <XCircle className="w-3 h-3" />
                  </button>

                  <button 
                     onClick={() => { setSearchQuery(""); setSelectedCategory('All'); }}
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
                Showing {filteredPosts.length} of {blogPosts.length} insights.
            </p>

            {/* Featured Post (Custom Redline Card Style) */}
            {featuredPost && (
                <div 
                    className="group relative bg-black border border-red-600/50 shadow-red-900/50 mb-8 flex flex-col md:flex-row hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                    {/* Hover Holographic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                    
                    <div className='md:w-1/3 p-6 bg-red-900/20 border-r border-red-600/50 flex flex-col justify-between relative z-10'>
                        <div className='flex justify-between items-start'>
                           <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 border border-red-600 px-2 py-0.5 mb-4">
                               FEATURED_PROTOCOL
                           </span>
                           <BookOpen className='w-5 h-5 text-red-600' />
                        </div>
                        <div className='mt-auto'>
                            <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">PUBLISHED_DATE</p>
                            <span className="text-sm font-bold text-white font-mono">{featuredPost.date}</span>
                        </div>
                    </div>

                    <div className="md:w-2/3 p-6 flex flex-col justify-between relative z-10">
                        <div className='mb-6'>
                            <h2 className="text-2xl font-bold text-white mb-3 leading-snug group-hover:text-red-500 transition-colors">
                                <a href={featuredPost.url} target="_blank" rel="noopener noreferrer" className='hover:underline decoration-dashed'>{featuredPost.title}</a>
                            </h2>
                            <p className="text-neutral-400 text-sm mb-4 font-mono border-l-2 border-white/10 pl-3 line-clamp-3">{featuredPost.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {featuredPost.tags.slice(0, 4).map(tag => (
                                    <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/10 text-neutral-500 bg-neutral-900">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm mt-auto pt-4 border-t border-white/10">
                             <div className="flex items-center gap-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                                <div className="flex items-center gap-1.5"><User className="w-3 h-3" /> {featuredPost.author.split(' ')[0]}</div>
                                <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {featuredPost.readTime.split(' ')[0]} MIN</div>
                            </div>
                            <a 
                                href={featuredPost.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="group/btn flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white border border-red-600 py-1 px-3 bg-red-600 hover:bg-red-700 transition-colors"
                            >
                                READ <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                            </a>
                        </div>
                    </div>
                    {/* Corner Decors */}
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
                </div>
            )}

            {/* Regular Posts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {regularPosts.map((post, index) => (
                    <div 
                        key={index} 
                        className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                    >
                        {/* Hover Holographic Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                        
                        {/* Top Bar: Date */}
                        <div className="flex justify-between items-center p-5 border-b border-white/5 bg-neutral-900/20 relative z-10">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                CAT: {post.category.toUpperCase().replace(/\s/g, '_')}
                            </span>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-600">
                                DATE: {post.date}
                            </span>
                        </div>

                        {/* Main Data Block */}
                        <div className="p-5 flex-grow flex flex-col relative z-10">
                            <h3 className="font-bold text-white text-base leading-snug mb-2 group-hover:text-red-500 transition-colors line-clamp-2">
                                {post.title}
                            </h3>
                            <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-4">
                                AUTHOR: {post.author}
                            </p>

                            <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-3 font-mono border-l-2 border-white/10 pl-3">
                                {post.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mt-auto">
                                {post.tags.slice(0, 3).map((tag) => (
                                    <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/10 text-neutral-500 bg-neutral-900">
                                        {tag}
                                    </span>
                                ))}
                                {post.tags.length > 3 && (
                                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/10 text-neutral-600 bg-neutral-900">
                                        +{post.tags.length - 3}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Footer: Metrics & Action */}
                        <div className="px-5 py-3 bg-neutral-900/30 border-t border-white/10 flex justify-between items-center relative z-10">
                            <div className="flex gap-3 text-[10px] font-mono text-neutral-500">
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                            </div>
                            
                            <a 
                                href={post.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="group/btn flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white hover:text-red-500 transition-colors"
                            >
                                Access <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                            </a>
                        </div>

                        {/* Corner Decors */}
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
                <div className="w-full h-[50vh] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-sm">
                    <BookOpen className="w-16 h-16 text-red-900/50 mb-6 animate-pulse" />
                    <h3 className="text-xl font-mono text-red-600 uppercase tracking-widest mb-2">Null_Articles</h3>
                    <p className="text-neutral-500 text-sm font-mono">No matching insights found in the archive.</p>
                    <Button 
                        onClick={() => { setSearchQuery(""); setSelectedCategory('All'); }}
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

export default BlogsPage;