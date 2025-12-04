import React from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
    Calendar, Ticket, PlusCircle, Server, Pin, Terminal, ArrowLeft, ArrowUp, ArrowUpRight, Activity, Clock, Hash, AlertTriangle
} from "lucide-react";
// import Events from "@/components/Events"; // Commented out to avoid dependency issues in this context

// --- Placeholder Data for Upcoming Events ---
const upcomingEventsData = [
    { title: "Azure AI Workshop", date: "Sept 10, 2025", platform: "Microsoft Learn", type: "Workshop", url: "#" },
    { title: "Frontend Masters Conference", date: "Sept 25-27, 2025", platform: "Global Web", type: "Conference", url: "#" },
    { title: "GCP Cloud Challenge", date: "Oct 5, 2025", platform: "Google Cloud", type: "Competition", url: "#" },
    { title: "Rust Lang Meetup", date: "Aug 30, 2025", platform: "Local Chapter", type: "Meetup", url: "#" },
];

const EventsPage = () => {
  const featuredEvent = {
    title: "Innovate AI 2025 Hackathon",
    date: "August 15-17, 2025",
    location: "Virtual & In-Person (Bangalore)",
    description: "Join the brightest minds to build the next generation of AI applications. Compete for over $20,000 in prizes, attend workshops from industry leaders, and network with top tech companies.",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    url: "#", // Using a placeholder link
  };

  const totalEvents = 1 + upcomingEventsData.length; // Placeholder calculation

  // Back to Top Logic
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  React.useEffect(() => {
    const checkScrollTop = () => setShowBackToTop(window.pageYOffset > 400);
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col font-sans selection:bg-red-900 selection:text-white text-white">
      {/* <Analytics /> */}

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
                   <span className="text-red-600">Events</span>
                </div>
            </div>

            {/* Right: Global Stats */}
            <div className="flex items-center gap-6">
                 <div className="hidden md:flex flex-col items-end">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Events</span>
                    <span className="text-sm font-bold text-white font-mono">{totalEvents}</span>
                 </div>
                 <div className="w-px h-8 bg-white/10 hidden md:block" />
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
                 </div>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pt-12 pb-16 relative">
        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />

        <div className="max-w-[1920px] mx-auto px-6">
          
          {/* Page Title Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-red-600 uppercase mb-2">
              COMPETITIVE_EVENTS_PROTOCOL
            </h2>
            <p className="text-sm font-mono text-neutral-500 max-w-3xl mx-auto">
              DISCOVER UPCOMING HACKATHONS, WORKSHOPS, AND CONFERENCES.
            </p>
          </div>

          {/* NEW: SYSTEM STATUS ALERT */}
          <div className="mb-10 bg-black border border-amber-600/50 shadow-lg shadow-amber-900/20 rounded-sm">
              <div className="p-4 flex items-start gap-4 border-l-4 border-amber-500">
                  <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1 animate-pulse" />
                  <div>
                      <h3 className="font-bold text-amber-400 font-mono text-sm uppercase tracking-widest">DATA_RETRIEVAL_WARNING</h3>
                      <p className="text-xs text-neutral-400 font-mono mt-1">LIVE EVENT FEED RETRIEVAL FACED ERRORS. DATA MAY BE OUTDATED. VERIFY DATES ON EXTERNAL PLATFORMS.</p>
                  </div>
              </div>
          </div>
          {/* END NEW: SYSTEM STATUS ALERT */}


          {/* Featured Event Section */}
          <section className="mb-16">
            <h3 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-3">// FEATURED_EVENT_MODULE</h3>
            
            <div className="group relative bg-black border border-red-600/50 shadow-red-900/50 flex flex-col md:flex-row hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Hover Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                
                {/* Left: Text Content */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center relative z-10">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-purple-600/50 text-purple-400 bg-purple-900/20 w-fit mb-4">HACKATHON_CLASS</span>
                  <h4 className="text-3xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">{featuredEvent.title}</h4>
                  
                  <div className="text-xs font-mono text-neutral-400 mt-3 flex flex-col gap-2 border-l-2 border-white/10 pl-3">
                      <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-red-400" /> {featuredEvent.date}</div>
                      <div className="flex items-center gap-2"><Pin className="w-4 h-4 text-red-400" /> {featuredEvent.location.toUpperCase().replace(/\s/g, '_')}</div>
                  </div>
                  
                  <p className="mt-4 text-sm font-mono text-neutral-300 leading-relaxed line-clamp-4">{featuredEvent.description}</p>
                  
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 text-[10px] font-mono uppercase tracking-widest">
                    <Button asChild size="lg" className="bg-red-600 text-white hover:bg-red-700 font-bold transition-all group rounded-sm">
                      <a href={featuredEvent.url} target="_blank" rel="noopener noreferrer">
                        REGISTER <Ticket className="w-3 h-3 ml-2 group-hover:rotate-12 transition-transform" />
                      </a>
                    </Button>
                    <Button asChild size="lg" className="text-white border-white/10 bg-black/50 hover:bg-neutral-800 font-bold transition-all rounded-sm">
                      <a href={featuredEvent.url} target="_blank" rel="noopener noreferrer">DETAILS</a>
                    </Button>
                  </div>
                </div>

                {/* Right: Image */}
                <div className="md:w-1/2 relative">
                    <img
                        src={featuredEvent.imageUrl}
                        alt={`Poster for ${featuredEvent.title}`}
                        onError={(e) => (e.currentTarget.src = "/fallback-image.jpg")}
                        className="w-full h-64 md:h-full object-cover"
                    />
                    <div className='absolute inset-0 bg-black/50' />
                </div>
                
                {/* Corner Decors */}
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
            </div>
          </section>

          {/* Upcoming Events List */}
          <section className="mb-16">
            <h3 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-3">// UPCOMING_PROTOCOLS</h3>
            
            <div className="space-y-4">
              {upcomingEventsData.map((event, index) => (
                <a href={event.url} target="_blank" rel="noopener noreferrer" className="block" key={index}>
                  <div className="group relative bg-black border border-white/10 flex items-center justify-between p-5 hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden">
                      {/* Hover Holographic Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/5 to-red-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                      
                      <div className="flex items-center gap-4 relative z-10">
                          <div className='w-10 h-10 bg-neutral-900 border border-white/10 flex items-center justify-center text-red-600 group-hover:text-white transition-colors flex-shrink-0'>
                              <Ticket className='w-5 h-5' />
                          </div>
                          
                          <div>
                              <p className="font-bold text-sm text-white font-mono leading-tight group-hover:text-red-400 transition-colors">{event.title.toUpperCase().replace(/\s/g, '_')}</p>
                              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{event.platform}</p>
                          </div>
                      </div>
                      
                      <div className='flex flex-col items-end relative z-10'>
                          <span className='text-[10px] font-mono uppercase tracking-widest text-white flex items-center gap-1'>
                              <Calendar className='w-3 h-3 text-red-600' /> {event.date}
                          </span>
                          <span className='text-[9px] font-mono uppercase tracking-widest text-neutral-600 mt-1'>{event.type.toUpperCase()}</span>
                      </div>

                      {/* Corner Decors (Subtle) */}
                      <div className="absolute top-0 right-0 w-1 h-1 bg-transparent group-hover:bg-white transition-colors" />
                      <div className="absolute bottom-0 left-0 w-1 h-1 bg-transparent group-hover:bg-white transition-colors" />
                  </div>
                </a>
              ))}
              {/* Fallback/Placeholder for the original Events component if it existed */}
              {/* <Events /> */} 
            </div>
          </section>

          {/* "Host an Event" Call-to-Action Section (Themed System Block) */}
          <section>
            <div className="bg-black border border-red-600/50 shadow-lg shadow-red-900/30">
              <div className="p-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left relative">
                
                <div className="flex items-center gap-6 relative z-10">
                  <div className="hidden sm:block bg-red-600/20 p-4 rounded-sm border border-red-500/30">
                     <PlusCircle size={32} className="flex-shrink-0 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-red-400 font-mono">LIST_YOUR_PROTOCOL_EVENT</h3>
                    <p className="text-xs font-mono text-neutral-400 mt-1">
                      SUBMIT YOUR WORKSHOP OR HACKATHON TO REACH THOUSANDS OF DEVELOPERS.
                    </p>
                  </div>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold w-full lg:w-auto flex-shrink-0 px-6 text-[10px] uppercase tracking-widest"
                >
                  <Link to="/submit-event">SUBMIT_EVENT <ArrowUpRight className="w-4 h-4 ml-2" /></Link>
                </Button>
                 {/* Corner Decors */}
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600" />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Consistent Footer */}
      <Footer />
      
      {showBackToTop && (
          <Button 
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 h-12 w-12 rounded-sm bg-red-600/90 p-3 text-white shadow-lg shadow-red-900/50 transition-transform duration-200 ease-in-out hover:bg-red-600 hover:scale-105 hover:shadow-red-600/70 z-50"
              aria-label="Go to top"
          >
              <ArrowUp className="h-6 w-6 animate-pulse" />
          </Button>
      )}
    </div>
  );
};

export default EventsPage;