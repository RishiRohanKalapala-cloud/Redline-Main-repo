import React, { useState, useMemo, useRef } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle, Clock, Code, Brain, Target, BookOpen, Lightbulb, Trophy, Github, ExternalLink, Server, Bot, Terminal, ArrowUp, ArrowUpRight, Hash, Activity } from "lucide-react";
import clsx from 'clsx';
// Assuming you have no Vercel Analytics setup in this themed context. If you do, you should re-import it.
// import { Analytics } from '@vercel/analytics/react';

// --- ALL ORIGINAL DATA IS PRESERVED ---
const dsaRoadmap = [
    { month: "Month 1", title: "Foundations & Arrays", topics: [{ id: "dsa-1-1", name: "Big O Notation & Complexity Analysis", hours: "8-10", difficulty: "Beginner" }, { id: "dsa-1-2", name: "Arrays & Two Pointers Technique", hours: "15-20", difficulty: "Beginner" }, { id: "dsa-1-3", name: "Sliding Window Problems", hours: "10-15", difficulty: "Beginner" }, { id: "dsa-1-4", name: "Basic Sorting Algorithms", hours: "8-12", difficulty: "Beginner" }], projects: ["Implement sorting visualizer", "Array manipulation exercises"], goals: "Master basic array operations and understand time/space complexity" },
    { month: "Month 2", title: "Strings & Hashing", topics: [{ id: "dsa-2-1", name: "String Manipulation & Pattern Matching", hours: "12-15", difficulty: "Beginner" }, { id: "dsa-2-2", name: "Hash Tables & Hash Maps", hours: "10-12", difficulty: "Intermediate" }, { id: "dsa-2-3", name: "Character Frequency Problems", hours: "8-10", difficulty: "Beginner" }, { id: "dsa-2-4", name: "Anagram & Palindrome Problems", hours: "6-8", difficulty: "Beginner" }], projects: ["Build a word frequency counter", "Implement custom hash table"], goals: "Master string algorithms and hash-based problem solving" },
    { month: "Month 3", title: "Linked Lists & Stacks/Queues", topics: [{ id: "dsa-3-1", name: "Singly & Doubly Linked Lists", hours: "15-18", difficulty: "Intermediate" }, { id: "dsa-3-2", name: "Stack Operations & Applications", hours: "10-12", difficulty: "Beginner" }, { id: "dsa-3-3", name: "Queue & Deque Operations", hours: "8-10", difficulty: "Beginner" }, { id: "dsa-3-4", name: "Linked List Reversal & Cycles", hours: "12-15", difficulty: "Intermediate" }], projects: ["Implement expression evaluator", "Build undo/redo functionality"], goals: "Master linear data structures and their applications" },
    { month: "Month 4", title: "Trees & Binary Search Trees", topics: [{ id: "dsa-4-1", name: "Binary Trees & Tree Traversals", hours: "15-20", difficulty: "Intermediate" }, { id: "dsa-4-2", name: "Binary Search Trees (BST)", hours: "12-15", difficulty: "Intermediate" }, { id: "dsa-4-3", name: "Tree Height & Depth Problems", hours: "8-10", difficulty: "Intermediate" }, { id: "dsa-4-4", name: "Lowest Common Ancestor", hours: "10-12", difficulty: "Intermediate" }], projects: ["Build a file system tree", "Implement autocomplete with trie"], goals: "Master tree data structures and recursive thinking" },
    { month: "Month 5", title: "Heaps & Priority Queues", topics: [{ id: "dsa-5-1", name: "Min/Max Heaps Implementation", hours: "12-15", difficulty: "Intermediate" }, { id: "dsa-5-2", name: "Priority Queue Applications", hours: "10-12", difficulty: "Intermediate" }, { id: "dsa-5-3", name: "Heap Sort Algorithm", hours: "6-8", difficulty: "Intermediate" }, { id: "dsa-5-4", name: "K-way Merge Problems", hours: "8-10", difficulty: "Advanced" }], projects: ["Build task scheduler", "Implement Dijkstra's algorithm"], goals: "Master heap data structure and priority-based algorithms" },
    { month: "Month 6", title: "Graphs & Advanced Algorithms", topics: [{ id: "dsa-6-1", name: "Graph Representation & Traversals", hours: "15-18", difficulty: "Advanced" }, { id: "dsa-6-2", name: "BFS & DFS Applications", hours: "12-15", difficulty: "Advanced" }, { id: "dsa-6-3", name: "Shortest Path Algorithms", hours: "15-20", difficulty: "Advanced" }, { id: "dsa-6-4", name: "Topological Sort & Cycle Detection", hours: "10-12", difficulty: "Advanced" }], projects: ["Build social network analyzer", "Implement GPS route finder"], goals: "Master graph algorithms and complex problem solving" },
    { month: "Month 7", title: "Dynamic Programming", topics: [{ id: "dsa-7-1", name: "1D Dynamic Programming", hours: "15-20", difficulty: "Advanced" }, { id: "dsa-7-2", name: "2D Dynamic Programming", hours: "18-25", difficulty: "Advanced" }, { id: "dsa-7-3", name: "Knapsack Problems", hours: "10-12", difficulty: "Advanced" }, { id: "dsa-7-4", name: "String DP Problems", hours: "12-15", difficulty: "Advanced" }], projects: ["Build optimal strategy game", "Implement text similarity checker"], goals: "Master dynamic programming and optimization techniques" },
    { month: "Month 8", title: "Advanced Topics & System Design", topics: [{ id: "dsa-8-1", name: "Tries & String Algorithms", hours: "10-12", difficulty: "Advanced" }, { id: "dsa-8-2", name: "Union Find (Disjoint Set)", hours: "8-10", difficulty: "Advanced" }, { id: "dsa-8-3", name: "Bit Manipulation", hours: "8-10", difficulty: "Intermediate" }, { id: "dsa-8-4", name: "System Design Basics", hours: "15-20", difficulty: "Advanced" }], projects: ["Build distributed cache", "Design URL shortener"], goals: "Master advanced data structures and system design principles" }
];
const webDevRoadmap = [
    { month: "Month 1", title: "HTML & CSS Fundamentals", topics: [{ id: "web-1-1", name: "HTML5 Semantic Elements", hours: "10-12", difficulty: "Beginner" }, { id: "web-1-2", name: "CSS3 & Flexbox", hours: "15-18", difficulty: "Beginner" }, { id: "web-1-3", name: "CSS Grid Layout", hours: "12-15", difficulty: "Beginner" }, { id: "web-1-4", name: "Responsive Design Principles", hours: "10-12", difficulty: "Beginner" }], projects: ["Build responsive portfolio website", "Create CSS art project"], goals: "Master HTML structure and CSS styling fundamentals" },
    { month: "Month 2", title: "JavaScript Fundamentals", topics: [{ id: "web-2-1", name: "ES6+ Features & Syntax", hours: "15-20", difficulty: "Beginner" }, { id: "web-2-2", name: "DOM Manipulation", hours: "12-15", difficulty: "Beginner" }, { id: "web-2-3", name: "Event Handling", hours: "8-10", difficulty: "Beginner" }, { id: "web-2-4", name: "Async JavaScript & Promises", hours: "12-15", difficulty: "Intermediate" }], projects: ["Interactive calculator", "Todo list application"], goals: "Master JavaScript fundamentals and DOM interactions" },
    { month: "Month 3", title: "Advanced JavaScript & APIs", topics: [{ id: "web-3-1", name: "Fetch API & AJAX", hours: "10-12", difficulty: "Intermediate" }, { id: "web-3-2", name: "Local Storage & Session Storage", hours: "6-8", difficulty: "Beginner" }, { id: "web-3-3", name: "Error Handling & Debugging", hours: "8-10", difficulty: "Intermediate" }, { id: "web-3-4", name: "Module Systems (ES6 Modules)", hours: "8-10", difficulty: "Intermediate" }], projects: ["Weather app with API", "Movie search application"], goals: "Master API integration and advanced JavaScript concepts" },
    { month: "Month 4", title: "React.js Fundamentals", topics: [{ id: "web-4-1", name: "React Components & JSX", hours: "15-18", difficulty: "Intermediate" }, { id: "web-4-2", name: "Props & State Management", hours: "12-15", difficulty: "Intermediate" }, { id: "web-4-3", name: "Event Handling in React", hours: "8-10", difficulty: "Intermediate" }, { id: "web-4-4", name: "React Hooks (useState, useEffect)", hours: "15-20", difficulty: "Intermediate" }], projects: ["React todo app", "Component library"], goals: "Master React fundamentals and component-based architecture" },
    { month: "Month 5", title: "Advanced React & State Management", topics: [{ id: "web-5-1", name: "Custom Hooks", hours: "10-12", difficulty: "Advanced" }, { id: "web-5-2", name: "Context API", hours: "8-10", difficulty: "Intermediate" }, { id: "web-5-3", name: "React Router", hours: "10-12", difficulty: "Intermediate" }, { id: "web-5-4", name: "Performance Optimization", hours: "12-15", difficulty: "Advanced" }], projects: ["Multi-page React app", "E-commerce frontend"], goals: "Master advanced React patterns and performance optimization" },
    { month: "Month 6", title: "Backend Development - Node.js", topics: [{ id: "web-6-1", name: "Node.js Fundamentals", hours: "12-15", difficulty: "Intermediate" }, { id: "web-6-2", name: "Express.js Framework", hours: "15-18", difficulty: "Intermediate" }, { id: "web-6-3", name: "RESTful API Design", hours: "12-15", difficulty: "Intermediate" }, { id: "web-6-4", name: "Middleware & Authentication", hours: "15-20", difficulty: "Advanced" }], projects: ["RESTful API server", "Authentication system"], goals: "Master backend development and API creation" },
    { month: "Month 7", title: "Database & Full Stack Integration", topics: [{ id: "web-7-1", name: "MongoDB & Mongoose", hours: "12-15", difficulty: "Intermediate" }, { id: "web-7-2", name: "SQL & PostgreSQL", hours: "15-18", difficulty: "Intermediate" }, { id: "web-7-3", name: "Database Design & Relationships", hours: "10-12", difficulty: "Intermediate" }, { id: "web-7-4", name: "Full Stack CRUD Operations", hours: "15-20", difficulty: "Advanced" }], projects: ["Full stack blog platform", "Social media clone"], goals: "Master database integration and full stack development" },
    { month: "Month 8", title: "DevOps & Deployment", topics: [{ id: "web-8-1", name: "Git & Version Control", hours: "8-10", difficulty: "Beginner" }, { id: "web-8-2", name: "Docker Containerization", hours: "12-15", difficulty: "Advanced" }, { id: "web-8-3", name: "Cloud Deployment (AWS/Vercel)", hours: "15-18", difficulty: "Advanced" }, { id: "web-8-4", name: "CI/CD Pipelines", hours: "10-12", difficulty: "Advanced" }], projects: ["Deploy full stack app", "Set up monitoring dashboard"], goals: "Master deployment and DevOps practices" }
];
const webDev4MonthRoadmap = [
    { month: "Month 1", title: "Web Fundamentals + HTML/CSS + Git", topics: [{ id: "web4-1-1", name: "How the web works (HTTP, DNS, Browsers, Hosting)", hours: "8-10", difficulty: "Beginner" }, { id: "web4-1-2", name: "HTML5 - Semantic tags, Forms, Tables, Media", hours: "15-20", difficulty: "Beginner" }, { id: "web4-1-3", name: "CSS3 - Flexbox, Grid, Responsive design", hours: "20-25", difficulty: "Beginner" }, { id: "web4-1-4", name: "Git & GitHub - Basics, branches, commits, pushing code", hours: "10-12", difficulty: "Beginner" }], projects: ["Personal portfolio", "Responsive landing page"], goals: "Master web fundamentals, HTML/CSS, and version control." },
    { month: "Month 2", title: "JavaScript + DOM + Advanced JS", topics: [{ id: "web4-2-1", name: "JavaScript Basics - Variables, Functions, Loops, Arrays, Objects", hours: "15-20", difficulty: "Beginner" }, { id: "web4-2-2", name: "ES6+ Features (arrow functions, destructuring)", hours: "10-12", difficulty: "Intermediate" }, { id: "web4-2-3", name: "DOM Manipulation - Events, querySelector, traversal", hours: "12-15", difficulty: "Intermediate" }, { id: "web4-2-4", name: "Async JavaScript - Promises, Async/Await, Fetch API", hours: "15-18", difficulty: "Intermediate" }], projects: ["Calculator", "To-Do App", "Weather App"], goals: "Master JavaScript fundamentals and DOM manipulation." },
    { month: "Month 3", title: "React.js + Frontend Projects", topics: [{ id: "web4-3-1", name: "React Basics - JSX, Components, Props, State", hours: "15-18", difficulty: "Intermediate" }, { id: "web4-3-2", name: "React Hooks - useState, useEffect, Component Lifecycle", hours: "12-15", difficulty: "Intermediate" }, { id: "web4-3-3", name: "Routing and State Management - React Router, Context API", hours: "10-12", difficulty: "Intermediate" }], projects: ["React Blog App", "Notes App", "Weather UI in React"], goals: "Master React.js and build dynamic frontend applications." },
    { month: "Month 4", title: "Backend (Node.js, Express, MongoDB) + Deployment", topics: [{ id: "web4-4-1", name: "Node.js + Express - basics, npm, routes, middleware", hours: "15-18", difficulty: "Intermediate" }, { id: "web4-4-2", name: "MongoDB + Mongoose - CRUD, Atlas setup, models", hours: "12-15", difficulty: "Intermediate" }, { id: "web4-4-3", name: "Authentication & Integration - JWT, bcrypt, API calls", hours: "15-20", difficulty: "Advanced" }, { id: "web4-4-4", name: "Deployment - Vercel/Netlify (Frontend), Render (Backend)", hours: "10-12", difficulty: "Advanced" }], projects: ["Full Stack Blog", "E-commerce App", "Auth App"], goals: "Master backend development and full-stack deployment." }
];
const webDev2MonthRoadmap = [
    { month: "Month 1", title: "Frontend Development", topics: [{ id: "web2-1-1", name: "Web Basics + HTML + CSS", hours: "20-25", difficulty: "Beginner" }, { id: "web2-1-2", name: "JavaScript (Core + DOM)", hours: "25-30", difficulty: "Intermediate" }, { id: "web2-1-3", name: "JavaScript Advanced + Git & GitHub", hours: "15-18", difficulty: "Intermediate" }, { id: "web2-1-4", name: "React.js Fundamentals & Hooks", hours: "20-25", difficulty: "Intermediate" }], projects: ["Portfolio page", "Calculator", "Weather App using API", "React To-Do App"], goals: "Master frontend development from basics to React." },
    { month: "Month 2", title: "Backend + Full Stack", topics: [{ id: "web2-2-1", name: "Node.js + Express.js for REST APIs", hours: "15-18", difficulty: "Intermediate" }, { id: "web2-2-2", name: "MongoDB + Mongoose for Database", hours: "12-15", difficulty: "Intermediate" }, { id: "web2-2-3", name: "Authentication (JWT) & Integration", hours: "15-20", difficulty: "Advanced" }, { id: "web2-2-4", name: "Deployment (Vercel, Render) + Final Project", hours: "10-15", difficulty: "Advanced" }], projects: ["Basic CRUD Blog API", "Notes App with Login", "Full Stack MERN Blog"], goals: "Master backend development and full-stack deployment." }
];
const exampleProjects = [
    { title: "E-Commerce Platform", description: "A full-featured online store with product listings, a shopping cart, and user authentication, built with the MERN stack.", roadmap: "Web Dev", technologies: ["React", "Node.js", "Express", "MongoDB"], imageUrl: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d54?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600", githubUrl: "#", liveDemoUrl: "#" },
    { title: "Pathfinding Visualizer", description: "An interactive web app that visualizes pathfinding algorithms like Dijkstra's and A* on a grid.", roadmap: "DSA", technologies: ["JavaScript", "HTML/CSS", "React"], imageUrl: "https://images.unsplash.com/photo-1584983842345-3addb54e36a3?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600", githubUrl: "#", liveDemoUrl: "#" },
    { title: "Social Media Dashboard", description: "A responsive dashboard for a social media application, featuring a feed, user profiles, and real-time notifications.", roadmap: "Web Dev", technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase"], imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600", githubUrl: "#", liveDemoUrl: "#" },
    { title: "Sudoku Solver", description: "A program that solves any valid Sudoku puzzle using the backtracking algorithm, with a simple UI.", roadmap: "DSA", technologies: ["Python", "Backtracking", "Pygame"], imageUrl: "https://images.unsplash.com/photo-1593113646773-ae62c1c7a875?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600", githubUrl: "#", liveDemoUrl: "#" },
];
const roadmapsData = {
    dsa: { title: "DSA (8 Months)", data: dsaRoadmap, description: "A comprehensive journey to master DSA concepts.", icon: Brain },
    webdev: { title: "Web Dev (8 Months)", data: webDevRoadmap, description: "A full-stack journey from HTML to deployment.", icon: Code },
    "webdev-4month": { title: "Web Dev (4 Months)", data: webDev4MonthRoadmap, description: "An intensive program for fast-paced learning.", icon: Bot },
    "webdev-2month": { title: "Web Dev (2 Months)", data: webDev2MonthRoadmap, description: "An accelerated bootcamp-style course.", icon: Server },
};

const Roadmaps = () => {
  // --- All state and logic hooks are preserved ---
  const [selectedRoadmap, setSelectedRoadmap] = useState("dsa");
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const roadmapsRef = useRef<HTMLDivElement>(null);

  const toggleCompletion = (itemId: string) => {
    const newCompleted = new Set(completedItems);
    if (newCompleted.has(itemId)) newCompleted.delete(itemId);
    else newCompleted.add(itemId);
    setCompletedItems(newCompleted);
  };

  const currentRoadmapData = roadmapsData[selectedRoadmap]?.data || [];
  
  const getCompletionPercentage = useMemo(() => {
    const totalItems = currentRoadmapData.reduce((acc, month) => acc + month.topics.length, 0);
    if (totalItems === 0) return 0;
    const completedCount = currentRoadmapData.reduce((acc, month) => acc + month.topics.filter(topic => completedItems.has(topic.id)).length, 0);
    return Math.round((completedCount / totalItems) * 100);
  }, [completedItems, currentRoadmapData]);
  
  // --- Themed color functions ---
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner": return "text-emerald-400 border-emerald-600/30 bg-emerald-900/20";
      case "Intermediate": return "text-amber-400 border-amber-600/30 bg-amber-900/20";
      case "Advanced": return "text-red-400 border-red-600/30 bg-red-900/20";
      default: return "text-neutral-500 border-neutral-700/30 bg-neutral-900/20";
    }
  };

  // Back to Top Logic
  const [showBackToTop, setShowBackToTop] = useState(false);
  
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
                       <span className="text-red-600">Roadmaps</span>
                    </div>
                </div>

                {/* Right: Global Stats */}
                <div className="flex items-center gap-6">
                     <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Protocols</span>
                        <span className="text-sm font-bold text-white font-mono">{Object.keys(roadmapsData).length}</span>
                     </div>
                     <div className="w-px h-8 bg-white/10 hidden md:block" />
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
                     </div>
                </div>
            </div>
        </header>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Themed Sidebar/Roadmap Selector */}
          <aside className="md:col-span-1 h-fit md:sticky top-24">
            <div className="bg-neutral-900/50 border border-white/10 p-4 rounded-sm">
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-3 border-b border-white/10 pb-2">PROTOCOL_SELECTION</h3>
                <div className="space-y-2">
                  {Object.entries(roadmapsData).map(([key, { title, icon: Icon, description }]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedRoadmap(key)}
                      className={clsx(
                        "w-full text-left p-3 rounded-sm transition-all duration-300 group border-l-2 flex flex-col",
                        selectedRoadmap === key
                          ? "bg-red-600/20 border-red-600 shadow-md text-white"
                          : "hover:bg-neutral-800/50 border-transparent hover:border-white/20 text-neutral-400"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={clsx("w-5 h-5 transition-colors flex-shrink-0", selectedRoadmap === key ? "text-red-400" : "text-neutral-500 group-hover:text-white")} />
                        <span className={clsx("font-mono text-xs uppercase tracking-widest", selectedRoadmap === key ? "text-white" : "text-neutral-400 group-hover:text-white")}>{title.toUpperCase().replace(/\s/g, '_')}</span>
                      </div>
                      <p className="text-[10px] font-mono text-neutral-500 group-hover:text-neutral-400 transition-colors mt-1 ml-8 line-clamp-1">{description}</p>
                    </button>
                  ))}
                </div>
                
                {/* Progress Bar (Themed) */}
                <div className="mt-6 p-3 bg-black/50 rounded-sm border border-neutral-800">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 mb-2 flex items-center gap-2">
                    <Trophy className="w-3 h-3 text-red-600" />
                    STATUS: COMPLETION_RATE
                  </h4>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div style={{ width: `${getCompletionPercentage}%` }} className="h-full bg-red-600 transition-all duration-500 shadow-lg shadow-red-900/50" />
                  </div>
                  <p className="text-xs font-mono text-white mt-2">{getCompletionPercentage}% Protocol Executed</p>
                </div>
            </div>
          </aside>

          {/* Main Timeline Section */}
          <main className="md:col-span-3">
            <section ref={roadmapsRef} className="scroll-mt-24">
                <div className="mb-8">
                    <h2 className="text-3xl font-mono font-bold text-red-600 uppercase">{roadmapsData[selectedRoadmap].title.toUpperCase().replace(/\s/g, '_')}</h2>
                    <p className="text-neutral-400 mt-2 text-xs font-mono">{roadmapsData[selectedRoadmap].description}</p>
                </div>
                
                <div className="relative">
                    {/* Themed Timeline Line (Pulsating Red) */}
                    <div className="absolute left-4 md:left-6 top-0 w-0.5 h-full bg-red-800 shadow-red-600/50 animate-pulse-slow"></div>
                    
                    <div className="space-y-12">
                        {currentRoadmapData.map((month, index) => (
                            <div key={month.month} className="relative pl-12 md:pl-16">
                                {/* Month Marker (High-Contrast Angular) */}
                                <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 md:w-12 md:h-12 bg-red-600 rotate-45 border-4 border-neutral-950 shadow-lg shadow-red-900/50">
                                    <span className='-rotate-45 text-white font-bold text-sm md:text-lg font-mono'>{index + 1}</span>
                                </div>
                                
                                {/* Month Card */}
                                <div className="bg-black border border-white/10 rounded-sm shadow-lg shadow-black/50 p-6 hover:border-red-600/50 transition-colors">
                                  <div className='border-b border-white/10 pb-4 mb-4'>
                                      <h3 className="text-xl font-mono font-bold text-white uppercase">{month.month}: {month.title.toUpperCase().replace(/\s/g, '_')}</h3>
                                      <p className="text-xs font-mono text-neutral-500 pt-2 border-l-2 border-white/10 pl-2">{month.goals}</p>
                                  </div>
                                  
                                  {/* Learning Topics */}
                                  <div className='mb-6'>
                                    <h4 className="font-mono text-sm text-red-400 mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4 text-red-600"/>PROTOCOL_TOPICS</h4>
                                    <div className="space-y-3">
                                      {month.topics.map((topic) => (
                                        <div key={topic.id} className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-sm border border-neutral-800">
                                          <div className="flex items-center gap-4">
                                            {/* Custom Checkbox */}
                                            <button onClick={() => toggleCompletion(topic.id)} className={clsx('w-5 h-5 rounded-sm border-2 flex items-center justify-center flex-shrink-0 transition-all', completedItems.has(topic.id) ? 'bg-red-600 border-red-600' : 'border-neutral-600 hover:border-red-600')}>
                                              {completedItems.has(topic.id) && <CheckCircle className="w-3 h-3 text-white" />}
                                            </button>
                                            <div>
                                              <span className={clsx('font-mono text-sm', completedItems.has(topic.id) ? 'line-through text-neutral-600' : 'text-neutral-200')}>{topic.name}</span>
                                              <div className="flex items-center flex-wrap gap-2 mt-1">
                                                <span className={`font-mono text-[9px] uppercase px-2 py-0.5 border ${getDifficultyColor(topic.difficulty)}`}>{topic.difficulty}</span>
                                                <span className="font-mono text-[9px] uppercase flex items-center gap-1.5 bg-neutral-800 text-neutral-400 border border-neutral-700/50 px-2 py-0.5"><Clock className="w-3 h-3" />EST:{topic.hours}</span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  {/* Practice Projects */}
                                  <div>
                                    <h4 className="font-mono text-sm text-red-400 mb-3 flex items-center gap-2"><Code className="w-4 h-4 text-red-600"/>PRACTICE_PROJECTS</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      {month.projects.map((project, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-3 bg-red-900/10 rounded-sm border border-red-800/30">
                                          <Lightbulb className="w-5 h-5 text-red-400 flex-shrink-0" />
                                          <span className="text-xs font-mono text-neutral-300">{project.toUpperCase().replace(/\s/g, '_')}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Example Capstone Projects (Themed Cards) */}
            <section className="mt-16 scroll-mt-24">
                <h2 className="text-3xl font-mono font-bold text-white uppercase mb-6 border-l-4 border-red-600 pl-3">// CAPSTONE_PROJECT_PROTOCOLS</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {exampleProjects.map((project, index) => (
                        <div key={index} className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden">
                            {/* Hover Holographic Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                            
                            {/* Image Placeholder with Redline Overlay */}
                            <div className='h-40 w-full overflow-hidden relative'>
                                <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                                <div className='absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors' />
                            </div>

                            <div className="p-5 flex flex-col flex-grow relative z-10">
                                <span className="text-[9px] font-mono uppercase px-2 py-0.5 border border-red-600/50 text-red-400 bg-red-900/20 w-fit mb-2">{project.roadmap.toUpperCase().replace(/\s/g, '_')}</span>
                                <h3 className="font-bold text-lg text-white mb-2 group-hover:text-red-500 transition-colors line-clamp-1">{project.title}</h3>
                                <p className="text-xs text-neutral-400 font-mono my-3 flex-grow line-clamp-3 border-l-2 border-white/10 pl-3">{project.description}</p>
                                
                                <div className="flex flex-wrap gap-2 my-4 pt-3 border-t border-white/10">
                                    {project.technologies.map(tech => <span key={tech} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-neutral-700/50 text-neutral-500 bg-neutral-900">{tech}</span>)}
                                </div>

                                <div className="mt-auto flex gap-3 text-[10px] font-mono uppercase tracking-widest">
                                    <Button asChild size="sm" className="w-full text-white bg-neutral-800/50 hover:bg-neutral-700 border border-neutral-700/50 rounded-sm font-bold">
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="w-3 h-3 mr-2"/> VIEW_CODE</a>
                                    </Button>
                                    <Button asChild size="sm" className="w-full bg-red-600 hover:bg-red-700 text-white rounded-sm font-bold">
                                        <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="w-3 h-3 mr-2"/> EXECUTE_DEMO</a>
                                    </Button>
                                </div>
                            </div>
                             {/* Corner Decors */}
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                        </div>
                    ))}
                </div>
            </section>
          </main>
        </div>
      </div>
      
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

export default Roadmaps;