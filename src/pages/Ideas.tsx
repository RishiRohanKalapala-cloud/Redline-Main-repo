import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists in the theme
import { Button } from "@/components/ui/button";
import { 
  Lightbulb, TrendingUp, Clock, Users, Search, MessageSquare, BrainCircuit, 
  ChevronDown, XCircle, ArrowUp, Filter, Terminal, Activity, Hash, Code as CodeIcon
} from "lucide-react";

// --- Data (Keeping the full list for context, showing a few as a reminder) ---
const ideas = [ /* ... Your full list of ideas remains here ... */ 
  {
    title: "Smart Home Energy Optimizer",
    description: "AI-powered system that learns usage patterns and automatically optimizes energy consumption",
    category: "IoT & AI",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["IoT", "Machine Learning", "Energy", "Smart Home"],
    timeToMarket: "6-12 months",
    targetAudience: "Homeowners",
  },
  {
    title: "Code Review Assistant",
    description: "AI tool that provides intelligent code reviews, suggests improvements, and detects security vulnerabilities",
    category: "Developer Tools",
    marketPotential: "Very High",
    complexity: "High",
    tags: ["AI", "Code Analysis", "Security", "DevOps"],
    timeToMarket: "8-14 months",
    targetAudience: "Developers",
  },
  {
    title: "Virtual Study Buddy",
    description: "Platform connecting students for virtual study sessions with AI-powered matching and progress tracking",
    category: "EdTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Education", "Social", "AI Matching", "Study"],
    timeToMarket: "4-8 months",
    targetAudience: "Students",
  },
  {
    title: "Sustainable Transport Router",
    description: "App that finds eco-friendly route combinations including public transport, bike-sharing, and walking",
    category: "GreenTech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Sustainability", "Transportation", "Mobile", "APIs"],
    timeToMarket: "3-6 months",
    targetAudience: "Eco-conscious travelers",
  },
  {
    title: "Mental Health Companion",
    description: "AI-powered mental health support app with mood tracking, personalized insights, and professional connections",
    category: "HealthTech",
    marketPotential: "Very High",
    complexity: "High",
    tags: ["Mental Health", "AI", "Healthcare", "Privacy"],
    timeToMarket: "12-18 months",
    targetAudience: "General public",
  },
  {
    title: "Local Skill Exchange Platform",
    description: "Community platform where people can trade skills and services without money, using a credit system",
    category: "Social Impact",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Community", "Skills", "Barter", "Local"],
    timeToMarket: "2-4 months",
    targetAudience: "Local communities",
  },
  {
    title: "AR Interior Designer",
    description: "Augmented reality app for visualizing furniture and decor in real spaces before purchasing",
    category: "AR/VR",
    marketPotential: "High",
    complexity: "High",
    tags: ["AR", "Interior Design", "E-commerce", "3D"],
    timeToMarket: "10-15 months",
    targetAudience: "Homeowners",
  },
  {
    title: "Blockchain Voting System",
    description: "Secure, transparent voting platform using blockchain technology for elections and polls",
    category: "Blockchain",
    marketPotential: "Very High",
    complexity: "Very High",
    tags: ["Blockchain", "Security", "Democracy", "Transparency"],
    timeToMarket: "18-24 months",
    targetAudience: "Government & Organizations",
  },
  {
    title: "Voice-Controlled Recipe Assistant",
    description: "Smart kitchen companion that guides cooking with voice commands and ingredient recognition",
    category: "IoT",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Voice AI", "Cooking", "Smart Kitchen", "IoT"],
    timeToMarket: "6-10 months",
    targetAudience: "Home cooks",
  },
  {
    title: "Personal Finance AI Coach",
    description: "AI-driven financial advisor that analyzes spending patterns and provides personalized money management tips",
    category: "FinTech",
    marketPotential: "Very High",
    complexity: "High",
    tags: ["AI", "Finance", "Budgeting", "Investment"],
    timeToMarket: "8-12 months",
    targetAudience: "Young professionals",
  },
  {
    title: "Pet Health Monitor",
    description: "Wearable device and app to track pet vital signs, activity, and health metrics",
    category: "PetTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["IoT", "Health", "Pets", "Wearables"],
    timeToMarket: "8-12 months",
    targetAudience: "Pet owners",
  },
  {
    title: "Language Exchange VR",
    description: "Virtual reality platform for immersive language learning through conversation with native speakers",
    category: "EdTech",
    marketPotential: "High",
    complexity: "High",
    tags: ["VR", "Language Learning", "Social", "Education"],
    timeToMarket: "12-18 months",
    targetAudience: "Language learners",
  },
  {
    title: "Micro-Investment Game",
    description: "Gamified investment platform teaching financial literacy through small, real investments",
    category: "FinTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Gaming", "Investment", "Education", "Finance"],
    timeToMarket: "6-9 months",
    targetAudience: "Young adults",
  },
  {
    title: "Smart Garden Assistant",
    description: "IoT system monitoring soil, weather, and plant health with automated watering and care recommendations",
    category: "AgriTech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["IoT", "Agriculture", "Automation", "Sustainability"],
    timeToMarket: "5-8 months",
    targetAudience: "Garden enthusiasts",
  },
  {
    title: "Mood-Based Music Generator",
    description: "AI that creates personalized music based on detected emotions and environmental factors",
    category: "AI & Music",
    marketPotential: "Medium",
    complexity: "High",
    tags: ["AI", "Music", "Emotion Detection", "Personalization"],
    timeToMarket: "10-14 months",
    targetAudience: "Music lovers",
  },
  {
    title: "Collaborative Workspace VR",
    description: "Virtual reality platform for remote teams to collaborate in shared 3D workspaces",
    category: "Remote Work",
    marketPotential: "Very High",
    complexity: "Very High",
    tags: ["VR", "Collaboration", "Remote Work", "3D"],
    timeToMarket: "15-20 months",
    targetAudience: "Remote teams",
  },
  {
    title: "Habit Formation Tracker",
    description: "Psychology-based app using behavioral science to help users build and maintain healthy habits",
    category: "Wellness",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Psychology", "Habits", "Wellness", "Gamification"],
    timeToMarket: "4-7 months",
    targetAudience: "Self-improvement seekers",
  },
  {
    title: "AI-Powered Resume Builder",
    description: "Intelligent resume creation tool that adapts content based on job descriptions and industry trends",
    category: "Career Tools",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["AI", "Career", "Resume", "Job Search"],
    timeToMarket: "3-6 months",
    targetAudience: "Job seekers",
  },
  {
    title: "Smart Wardrobe Assistant",
    description: "AI-powered closet organizer that suggests outfits based on weather, events, and personal style",
    category: "Fashion Tech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["AI", "Fashion", "Style", "Weather"],
    timeToMarket: "6-9 months",
    targetAudience: "Fashion conscious",
  },
  {
    title: "Neighborhood Safety Network",
    description: "Community-driven platform for sharing safety information and coordinating neighborhood watch activities",
    category: "Safety",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Community", "Safety", "Social", "Location"],
    timeToMarket: "3-5 months",
    targetAudience: "Local communities",
  },
  {
    title: "Elderly Care Companion",
    description: "AI companion app for elderly users providing medication reminders, emergency alerts, and social interaction",
    category: "HealthTech",
    marketPotential: "Very High",
    complexity: "High",
    tags: ["Healthcare", "AI", "Elderly Care", "Emergency"],
    timeToMarket: "10-15 months",
    targetAudience: "Elderly & families",
  },
  {
    title: "Event Planning Assistant",
    description: "Comprehensive platform for planning events with vendor matching, budget tracking, and timeline management",
    category: "Event Management",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Events", "Planning", "Budget", "Vendor Management"],
    timeToMarket: "5-8 months",
    targetAudience: "Event planners",
  },
  {
    title: "Skill Assessment Platform",
    description: "AI-driven platform for evaluating technical and soft skills through interactive challenges and simulations",
    category: "HR Tech",
    marketPotential: "High",
    complexity: "High",
    tags: ["AI", "Skills", "Assessment", "HR"],
    timeToMarket: "8-12 months",
    targetAudience: "HR departments",
  },
  {
    title: "Local Food Discovery",
    description: "App connecting users with local food producers, farmers markets, and authentic regional cuisine",
    category: "Food Tech",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Food", "Local", "Discovery", "Community"],
    timeToMarket: "3-6 months",
    targetAudience: "Food enthusiasts",
  },
  {
    title: "Meditation Space Finder",
    description: "Platform for finding and booking quiet spaces for meditation, yoga, and mindfulness practices",
    category: "Wellness",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Meditation", "Wellness", "Booking", "Mindfulness"],
    timeToMarket: "2-4 months",
    targetAudience: "Wellness seekers",
  },
  {
    title: "Smart Water Quality Monitor",
    description: "IoT device and app for real-time monitoring of home water quality with health recommendations",
    category: "HealthTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["IoT", "Health", "Water Quality", "Monitoring"],
    timeToMarket: "6-10 months",
    targetAudience: "Health-conscious families",
  },
  {
    title: "Virtual Art Gallery",
    description: "VR/AR platform for artists to showcase work in immersive digital galleries with social features",
    category: "Art & Culture",
    marketPotential: "Medium",
    complexity: "High",
    tags: ["VR", "AR", "Art", "Gallery", "Social"],
    timeToMarket: "8-12 months",
    targetAudience: "Artists & art lovers",
  },
  {
    title: "Freelancer Project Matcher",
    description: "AI-powered platform matching freelancers with projects based on skills, availability, and preferences",
    category: "Gig Economy",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["AI", "Freelancing", "Matching", "Gig Economy"],
    timeToMarket: "4-7 months",
    targetAudience: "Freelancers & businesses",
  },
  {
    title: "Sleep Optimization Coach",
    description: "Comprehensive sleep tracking and improvement platform using environmental data and personal habits",
    category: "HealthTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Sleep", "Health", "Tracking", "Optimization"],
    timeToMarket: "5-8 months",
    targetAudience: "Sleep-troubled individuals",
  },
  {
    title: "Carbon Footprint Gamifier",
    description: "Gamified app for tracking and reducing personal carbon footprint with community challenges",
    category: "Sustainability",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Sustainability", "Gaming", "Carbon", "Community"],
    timeToMarket: "4-6 months",
    targetAudience: "Environmentally conscious",
  },
  {
    title: "Remote Team Building Hub",
    description: "Platform offering virtual team building activities, games, and collaboration exercises",
    category: "Remote Work",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Remote Work", "Team Building", "Games", "Collaboration"],
    timeToMarket: "3-5 months",
    targetAudience: "Remote teams",
  },
  {
    title: "AI Recipe Optimizer",
    description: "Smart cooking assistant that optimizes recipes based on available ingredients and dietary preferences",
    category: "Food Tech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["AI", "Cooking", "Recipe", "Optimization"],
    timeToMarket: "4-7 months",
    targetAudience: "Home cooks",
  },
  {
    title: "Digital Detox Companion",
    description: "App helping users reduce screen time through mindful usage tracking and alternative activity suggestions",
    category: "Digital Wellness",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Digital Wellness", "Screen Time", "Mindfulness", "Health"],
    timeToMarket: "2-4 months",
    targetAudience: "Digital wellness seekers",
  },
  {
    title: "Smart Parking Solution",
    description: "IoT-based parking management system with real-time availability tracking and reservation features",
    category: "Smart City",
    marketPotential: "High",
    complexity: "High",
    tags: ["IoT", "Smart City", "Parking", "Real-time"],
    timeToMarket: "8-12 months",
    targetAudience: "City planners & drivers",
  },
  {
    title: "Volunteer Matching Platform",
    description: "Platform connecting volunteers with organizations based on skills, interests, and availability",
    category: "Social Impact",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Volunteering", "Social Impact", "Matching", "Community"],
    timeToMarket: "3-5 months",
    targetAudience: "Volunteers & nonprofits",
  },
  {
    title: "Language Pronunciation Coach",
    description: "AI-powered app for improving pronunciation using speech recognition and personalized feedback",
    category: "EdTech",
    marketPotential: "High",
    complexity: "High",
    tags: ["AI", "Language Learning", "Speech Recognition", "Education"],
    timeToMarket: "6-10 months",
    targetAudience: "Language learners",
  },
  {
    title: "Sustainable Shopping Guide",
    description: "App scanning products to provide sustainability ratings and eco-friendly alternatives",
    category: "Sustainability",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Sustainability", "Shopping", "Eco-friendly", "Scanner"],
    timeToMarket: "5-8 months",
    targetAudience: "Conscious consumers",
  },
  {
    title: "Personal Brand Builder",
    description: "Comprehensive platform for building and managing personal brand across social media and professional networks",
    category: "Personal Development",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Personal Branding", "Social Media", "Professional", "Content"],
    timeToMarket: "4-7 months",
    targetAudience: "Professionals & creators",
  },
  {
    title: "Micro-Learning Platform",
    description: "Bite-sized learning platform delivering personalized educational content in 5-minute sessions",
    category: "EdTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["Education", "Micro-learning", "Personalization", "Mobile"],
    timeToMarket: "5-8 months",
    targetAudience: "Busy professionals",
  },
  {
    title: "Smart Home Security Hub",
    description: "Integrated security system with AI-powered threat detection and automated response protocols",
    category: "Smart Home",
    marketPotential: "Very High",
    complexity: "High",
    tags: ["Smart Home", "Security", "AI", "Automation"],
    timeToMarket: "10-15 months",
    targetAudience: "Homeowners",
  },
  {
    title: "Wellness Challenge Creator",
    description: "Platform for creating and participating in personalized wellness challenges with friends and community",
    category: "Wellness",
    marketPotential: "Medium",
    complexity: "Low",
    tags: ["Wellness", "Challenges", "Community", "Gamification"],
    timeToMarket: "3-5 months",
    targetAudience: "Health enthusiasts",
  },
  {
    title: "AI Code Documentation",
    description: "Automated tool for generating comprehensive code documentation using AI analysis of codebases",
    category: "Developer Tools",
    marketPotential: "High",
    complexity: "High",
    tags: ["AI", "Documentation", "Code Analysis", "Developer Tools"],
    timeToMarket: "6-9 months",
    targetAudience: "Developers",
  },
  {
    title: "Virtual Interior Design",
    description: "AI-powered interior design service offering personalized room makeovers through virtual consultations",
    category: "Design Tech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["AI", "Interior Design", "Virtual", "Personalization"],
    timeToMarket: "6-10 months",
    targetAudience: "Homeowners",
  },
  {
    title: "Fitness Form Checker",
    description: "AI-powered app using computer vision to analyze workout form and provide real-time corrections",
    category: "FitnesssTech",
    marketPotential: "High",
    complexity: "High",
    tags: ["AI", "Computer Vision", "Fitness", "Form Analysis"],
    timeToMarket: "8-12 months",
    targetAudience: "Fitness enthusiasts",
  },
  {
    title: "Startup Idea Validator",
    description: "Platform for validating startup ideas through market research, competitor analysis, and user feedback",
    category: "Business Tools",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Startup", "Validation", "Market Research", "Analysis"],
    timeToMarket: "4-6 months",
    targetAudience: "Entrepreneurs",
  },
  {
    title: "Smart Study Scheduler",
    description: "AI-powered study planner that optimizes learning schedules based on retention patterns and deadlines",
    category: "EdTech",
    marketPotential: "High",
    complexity: "Medium",
    tags: ["AI", "Education", "Scheduling", "Learning Optimization"],
    timeToMarket: "5-8 months",
    targetAudience: "Students",
  },
  {
    title: "Community Garden Network",
    description: "Platform connecting community gardens with volunteers, resources, and knowledge sharing",
    category: "Community",
    marketPotential: "Low",
    complexity: "Low",
    tags: ["Community", "Gardening", "Volunteering", "Sustainability"],
    timeToMarket: "2-4 months",
    targetAudience: "Community gardeners",
  },
  {
    title: "Expense Splitting Smart App",
    description: "Advanced expense splitting app with OCR receipt scanning, automatic categorization, and payment integration",
    category: "FinTech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Finance", "Expense Splitting", "OCR", "Payment"],
    timeToMarket: "4-6 months",
    targetAudience: "Groups & roommates",
  },
  {
    title: "Senior Tech Support",
    description: "Simplified tech support platform specifically designed for elderly users with patient, step-by-step guidance",
    category: "Accessibility",
    marketPotential: "High",
    complexity: "Low",
    tags: ["Accessibility", "Senior Citizens", "Tech Support", "Simplicity"],
    timeToMarket: "3-5 months",
    targetAudience: "Elderly users",
  },
  {
    title: "Travel Memory Keeper",
    description: "AI-powered travel journal that automatically organizes photos, routes, and experiences into beautiful travel stories",
    category: "Travel Tech",
    marketPotential: "Medium",
    complexity: "Medium",
    tags: ["Travel", "AI", "Photo Organization", "Storytelling"],
    timeToMarket: "5-8 months",
    targetAudience: "Travelers",
  }
];

// --- Custom Components & Helpers from the Reference Theme ---

const FilterPill = ({ label, active, onClick, icon: Icon, count }: any) => (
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
      {count !== undefined && <span className="opacity-50">[{count}]</span>}
    </div>
    {/* Corner accents */}
    <div className={`absolute top-0 left-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
    <div className={`absolute bottom-0 right-0 w-1 h-1 ${active ? 'bg-white' : 'bg-transparent group-hover:bg-red-600'}`} />
  </button>
);

const getStatusClass = (status: string) => {
    switch (status) {
        case "Very High": return 'bg-red-600/20 text-red-400 border-red-600';
        case "High": return 'bg-amber-600/20 text-amber-400 border-amber-600';
        case "Medium": return 'bg-blue-600/20 text-blue-400 border-blue-600';
        case "Low": return 'bg-emerald-600/20 text-emerald-400 border-emerald-600';
        default: return 'bg-neutral-600/20 text-neutral-400 border-neutral-600';
    }
};

const IdeasPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPotential, setSelectedPotential] = useState<string>("All");
  const [selectedComplexity, setSelectedComplexity] = useState<string>("All");
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // --- Scroll to Top Logic (Kept) ---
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

  // --- Filtering Logic ---
  const allCategories = useMemo(() => {
    return ["All", ...Array.from(new Set(ideas.map(idea => idea.category)))].sort();
  }, []);
  
  const allPotentials = useMemo(() => ["All", "Very High", "High", "Medium", "Low"], []);
  const allComplexities = useMemo(() => ["All", "Very High", "High", "Medium", "Low"], []);

  const filteredIdeas = useMemo(() => {
    return ideas.filter(idea => {
      const matchesCategory = selectedCategory === "All" || idea.category === selectedCategory;
      const matchesPotential = selectedPotential === "All" || idea.marketPotential === selectedPotential;
      const matchesComplexity = selectedComplexity === "All" || idea.complexity === selectedComplexity;
      
      const matchesSearch =
        !searchQuery ||
        idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        idea.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesPotential && matchesComplexity && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedPotential, selectedComplexity]);
  
  // Helper to toggle state for pill filters
  const toggleFilter = (setter, currentValue, value) => {
    setter(currentValue === value ? 'All' : value);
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
               <span className="text-red-600">Ideas</span>
            </div>
          </div>

          {/* Right: Global Stats */}
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Ideas</span>
                <span className="text-sm font-bold text-white font-mono">{ideas.length}</span>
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
                     placeholder="SEARCH_CONCEPT..." 
                     className="w-full bg-black border border-white/20 py-2.5 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-red-600 transition-colors uppercase placeholder:text-neutral-700"
                  />
               </div>

               {/* Filter Array */}
               <div className="flex flex-wrap gap-3 items-center w-full xl:w-auto">
                  <div className="flex items-center gap-2 mr-4">
                     <Filter className="w-3 h-3 text-neutral-500" />
                     <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Idea_Matrix:</span>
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

                  <div className="h-4 w-px bg-white/10 mx-2 hidden md:block" />

                  {/* Market Potential Pills */}
                  {allPotentials.filter(d => d !== 'All').slice(0, 2).map(potential => (
                     <FilterPill 
                        key={potential} 
                        label={`POT: ${potential.slice(0, 3)}`} 
                        active={selectedPotential === potential} 
                        onClick={() => toggleFilter(setSelectedPotential, selectedPotential, potential)} 
                        icon={TrendingUp}
                     />
                  ))}
                  
                  <div className="h-4 w-px bg-white/10 mx-2 hidden md:block" />

                  {/* Complexity Pills */}
                  {allComplexities.filter(d => d !== 'All').slice(0, 2).map(complexity => (
                     <FilterPill 
                        key={complexity} 
                        label={`CMP: ${complexity.slice(0, 3)}`} 
                        active={selectedComplexity === complexity} 
                        onClick={() => toggleFilter(setSelectedComplexity, selectedComplexity, complexity)} 
                        icon={BrainCircuit}
                     />
                  ))}
               </div>
            </div>
            
            {/* Active Filters Display */}
            {(selectedCategory !== 'All' || selectedPotential !== 'All' || selectedComplexity !== 'All') && (
               <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                  <span className="text-[10px] font-mono text-red-600 uppercase tracking-widest flex items-center gap-2 mr-2">
                     <Hash className="w-3 h-3" /> Active_Filters:
                  </span>
                  
                  {/* Display Category Filter */}
                  {selectedCategory !== 'All' && (
                       <button 
                            onClick={() => setSelectedCategory('All')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            CAT:{selectedCategory.slice(0, 5).toUpperCase()} <XCircle className="w-3 h-3" />
                        </button>
                  )}

                  {/* Display Potential Filter */}
                  {selectedPotential !== 'All' && (
                       <button 
                            onClick={() => setSelectedPotential('All')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            POT:{selectedPotential.toUpperCase()} <XCircle className="w-3 h-3" />
                        </button>
                  )}
                   {/* Display Complexity Filter */}
                   {selectedComplexity !== 'All' && (
                       <button 
                            onClick={() => setSelectedComplexity('All')}
                            className="flex items-center gap-1 px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono uppercase hover:bg-red-600 hover:text-white transition-colors"
                        >
                            CMP:{selectedComplexity.toUpperCase()} <XCircle className="w-3 h-3" />
                        </button>
                  )}

                  <button 
                     onClick={() => { setSearchQuery(""); setSelectedCategory('All'); setSelectedPotential('All'); setSelectedComplexity('All'); }}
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
                Showing {filteredIdeas.length} of {ideas.length} concepts.
            </p>

            {/* 3. THE DATA GRID (Custom Card Style) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredIdeas.map((idea, index) => (
                    <div 
                        key={index} 
                        className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                    >
                        {/* Hover Holographic Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                        
                        {/* Top Bar: Category */}
                        <div className="flex justify-between items-center p-5 border-b border-white/5 bg-neutral-900/20 relative z-10">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400">
                                CATEGORY: {idea.category.toUpperCase().replace(/\s/g, '_')}
                            </span>
                            <Lightbulb className="w-4 h-4 text-neutral-700 group-hover:text-red-600 transition-colors" />
                        </div>

                        {/* Main Data Block */}
                        <div className="p-5 flex-grow flex flex-col relative z-10">
                            <div className="mb-4">
                                <div className="w-10 h-10 mb-4 border border-white/10 bg-neutral-900 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                                    <Lightbulb className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                                </div>
                                <h3 className="font-bold text-white text-base leading-snug mb-1 group-hover:text-red-500 transition-colors line-clamp-2">
                                    {idea.title}
                                </h3>
                                <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                                    AUDIENCE: {idea.targetAudience}
                                </p>
                            </div>

                            <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-3 font-mono border-l-2 border-white/10 pl-3">
                                {idea.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mt-auto">
                                {idea.tags.slice(0, 3).map((tag) => (
                                    <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/10 text-neutral-500 bg-neutral-900">
                                        {tag}
                                    </span>
                                ))}
                                {idea.tags.length > 3 && (
                                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/10 text-neutral-600 bg-neutral-900">
                                        +{idea.tags.length - 3}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Footer: Metrics */}
                        <div className="px-5 py-3 bg-neutral-900/30 border-t border-white/10 flex justify-between items-center relative z-10 text-[10px] font-mono uppercase tracking-widest">
                            <div className="flex items-center gap-2">
                                <span className='text-neutral-500'>POT:</span>
                                <span className={`px-2 py-0.5 border ${getStatusClass(idea.marketPotential)}`}>
                                    {idea.marketPotential}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className='text-neutral-500'>CMP:</span>
                                <span className={`px-2 py-0.5 border ${getStatusClass(idea.complexity)}`}>
                                    {idea.complexity}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-neutral-500">
                                <Clock className="w-3 h-3" />
                                <span className='text-white'>{idea.timeToMarket.split(' ')[0]}*</span>
                            </div>
                        </div>

                        {/* Corner Decors */}
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredIdeas.length === 0 && (
                <div className="w-full h-[50vh] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-sm">
                    <BrainCircuit className="w-16 h-16 text-red-900/50 mb-6 animate-pulse" />
                    <h3 className="text-xl font-mono text-red-600 uppercase tracking-widest mb-2">Null_Concept</h3>
                    <p className="text-neutral-500 text-sm font-mono">No matching ideas found in the database.</p>
                    <Button 
                        onClick={() => { setSearchQuery(""); setSelectedCategory('All'); setSelectedPotential('All'); setSelectedComplexity('All'); }}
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

export default IdeasPage;