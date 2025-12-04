import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Rocket, Users, Code, Palette, Globe, CheckCircle, ExternalLink, Home,
  Target, Zap, Settings, Menu, BrainCircuit, Shuffle, Focus,
  Layers, Smartphone, Sparkles, Monitor, ArrowUp, Command, Database, Lightbulb,
  ArrowUpRight, Server, Terminal, Hash, Activity, BookOpen
} from "lucide-react";
import { useState, useEffect } from 'react';
import clsx from 'clsx'; // Utility for conditional classes

// --- DATA (Unchanged) ---
const corePrinciples = [
  { icon: BrainCircuit, title: "AI as Your Collaborator", description: "Shift your mindset from viewing AI as a simple tool to seeing it as a creative partner. It can brainstorm, write boilerplate code, suggest designs, and even debug, freeing you to focus on high-level architecture and user experience." },
  { icon: Shuffle, title: "Embrace Iterative Development", description: "Use AI to rapidly prototype and test ideas. Generate multiple versions of a component or layout, get real-time feedback, and refine your work in cycles. This agile approach leads to better products, faster." },
  { icon: Focus, title: "Focus on the 'What', Not Just the 'How'", description: "Delegate the tedious 'how' of implementation to AI. Clearly define 'what' you want to achieve—the features, the user flow, the design aesthetic—and let AI tools handle much of the syntactical heavy lifting." }
];
const traditionalDevelopment = {
  id: "traditional-development",
  icon: Layers,
  title: "The Traditional Development Path",
  description: "While AI accelerates development, understanding the traditional path provides a powerful foundation. This approach involves manual coding and a deep understanding of core technologies, giving you full control and insight into your web applications.",
  pillars: [
    { title: "HTML, CSS, & JavaScript", description: "The three pillars of the web. HTML structures the content, CSS styles it, and JavaScript adds interactivity." },
    { title: "Frameworks & Libraries", description: "Tools like React, Vue, and Angular provide structured ways to build complex user interfaces efficiently." },
    { title: "Backend & Databases", description: "Server-side logic (Node.js, Python) and databases (SQL, NoSQL) handle data, user accounts, and business logic." },
    { title: "Version Control with Git", description: "Essential for tracking changes, collaborating with others, and managing code history." }
  ]
};
const appDevelopment = [
  { id: "react-native", title: "React Native", icon: Code, description: "Leverage your React knowledge to build native mobile apps for both iOS and Android from a single codebase. Ideal for web developers transitioning to mobile.", points: ["Write once, run anywhere.", "Large ecosystem and community support.", "Hot-reloading for faster development cycles."], tools: ["Expo", "React Navigation", "Redux Toolkit"] },
  { id: "flutter", title: "Flutter", icon: Sparkles, description: "Google's UI toolkit for building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase. Known for its performance and expressive UI.", points: ["High-performance 60/120fps rendering.", "Rich, customizable widget library.", "Excellent documentation and tooling."], tools: ["Dart", "Firebase", "Bloc/Provider"] },
  { id: "native", title: "Native (Kotlin/Swift)", icon: Smartphone, description: "Build apps directly for a specific platform (Android or iOS) for the best possible performance, latest features, and deepest integration with the operating system.", points: ["Unmatched performance and responsiveness.", "Immediate access to new OS features and APIs.", "The ultimate user experience for a specific platform."], tools: ["Android Studio (Kotlin)", "Xcode (Swift)", "Jetpack Compose", "SwiftUI"] }
];
const skillLevels = [
  { id: "beginner", level: "Beginners", icon: Users, description: "For those new to web development, AI can build the foundation for you. You can create clean, single-page websites like a personal bio, a project showcase, or a simple landing page with a contact form. AI helps with code, content, and design.", examples: ["Personal portfolio site", "Hobby showcase page", "Functional contact forms", "Event landing pages"] },
  { id: "intermediate", level: "Intermediate", icon: Code, description: "If you have some coding knowledge, AI becomes a powerful accelerator. Build multi-page websites like blogs or small business sites. AI can help you structure your code, manage state, and integrate with services like payment gateways or CMS platforms.", examples: ["Small business websites", "Personal blog platforms", "Basic e-commerce stores", "Interactive portfolio sites"] },
  { id: "advanced", level: "Advanced", icon: Rocket, description: "For seasoned developers, AI is a force multiplier. Scaffold entire full-stack applications with databases, authentication, and APIs in minutes. Use AI for complex tasks like algorithm optimization, automated testing, and integrating advanced features like AI-powered search.", examples: ["Full-stack web applications", "SaaS starter platforms", "Social media concepts", "AI-native tools and utilities"] }
];
const developmentSteps = [
    { step: 1, id: 'step-1', title: "Planning the Webpage", icon: Target, objective: "Define the webpage's purpose, target audience, content structure, and technical requirements.", importance: "A clear plan ensures the webpage aligns with its goals, user needs, and provides a roadmap for development. AI can help brainstorm and structure this plan.", tools: [ { name: "Grok", url: "https://grok.x.ai/", description: "Brainstorm creative ideas and generate detailed outlines." }, { name: "ChatGPT", url: "https://chat.openai.com/", description: "Generate comprehensive content plans and JSON sitemaps." }, { name: "Claude", url: "https://claude.ai/", description: "Create detailed project specifications and user flows." }, { name: "Dribbble", url: "https://dribbble.com/", description: "Browse thousands of design inspirations and UI patterns." } ], actionSteps: [ "Define your webpage's primary purpose and goals.", "Identify your target audience and their needs.", "Use an AI chat tool to generate a content outline and site structure.", "Plan the user journey and interaction flow.", "Choose your primary AI development tools based on your skill level." ], output: "A comprehensive outline with sections, features, target audience, and technical requirements." },
    { step: 2, id: 'step-2', title: "Designing the User Interface (UI)", icon: Palette, objective: "Create an attractive, user-friendly, and accessible design that enhances user engagement and experience.", importance: "Good design increases user engagement, improves accessibility, and reflects professionalism. AI can now generate production-ready design code.", tools: [ { name: "Lovable", url: "https://lovable.dev/", description: "Create React-based UI with Tailwind CSS via prompts." }, { name: "Vercel v0", url: "https://v0.dev/", description: "Generate modern, responsive React components." }, { name: "Midjourney", url: "https://www.midjourney.com/", description: "Generate mood boards and unique visual assets." }, { name: "Figma", url: "https://www.figma.com/", description: "Professional design tool with AI plugins for automation." } ], actionSteps: [ "Use AI image generators to create a mood board and color palette.", "Sketch a rough wireframe on paper and use a tool like Uizard to digitize it.", "Use a generative UI tool like v0.dev or Lovable to create components from prompts.", "Ensure the design is responsive across different screen sizes.", "Generate or source visual assets and graphics." ], output: "Complete UI mockups or, ideally, AI-generated, production-ready code for your layouts." },
    { step: 3, id: 'step-3', title: "Developing the Frontend", icon: Code, objective: "Build the webpage's structure, styling, and client-side functionality using modern web technologies.", importance: "The frontend defines the user's visual and interactive experience. AI code assistants can write, debug, and refactor code, saving hours.", tools: [ { name: "Replit", url: "https://replit.com/", description: "Browser-based IDE with an AI Agent for real-time coding." }, { name: "GitHub Copilot", url: "https://github.com/features/copilot", description: "The industry-standard AI pair programmer in your editor." }, { name: "Cursor", url: "https://cursor.sh/", description: "An AI-first code editor designed for productivity." }, { name: "CodePen", url: "https://codepen.io/", description: "Test and experiment with frontend snippets." } ], actionSteps: [ "Set up your development environment (local or cloud-based like Replit).", "Use your AI-generated UI code as a starting point.", "Use an AI assistant like Copilot to write JavaScript for interactivity.", "Ask the AI to explain, refactor, or debug code snippets you don't understand.", "Continuously check for performance and accessibility best practices." ], output: "A fully functional frontend with responsive design and interactive elements." },
    { step: 4, id: 'step-4', title: "Adding Backend & Interactivity", icon: Zap, objective: "Implement dynamic features like forms, databases, user accounts, and API integrations.", importance: "Interactivity and data persistence turn a static page into a dynamic application. AI can scaffold entire backends for you.", tools: [ { name: "Bolt.new", url: "https://bolt.new/", description: "Generate complete full-stack applications with AI in minutes." }, { name: "Supabase", url: "https://supabase.com/", description: "Open-source Firebase alternative with DB, Auth, and APIs." }, { name: "Formspree", url: "https://formspree.io/", description: "Easiest way to add a functional email form." }, { name: "Netlify", url: "https://www.netlify.com/", description: "Offers serverless functions and forms for interactivity." } ], actionSteps: [ "For full applications, use a tool like Bolt.new to generate the entire stack.", "For simpler needs, integrate a backend-as-a-service like Supabase or Firebase.", "Implement contact forms using a service like Formspree or Netlify Forms.", "If needed, set up user authentication using your chosen backend service.", "Integrate with external APIs for data, like weather or maps." ], output: "An interactive webpage with functional forms, user accounts, and/or dynamic content." },
    { step: 5, id: 'step-5', title: "Testing and Quality Assurance", icon: Settings, objective: "Ensure the webpage functions correctly across different devices, browsers, and user scenarios.", importance: "Thorough testing prevents bugs and ensures a seamless user experience. AI can automate and accelerate this critical phase.", tools: [ { name: "Testim", url: "https://www.testim.io/", description: "AI-powered automated testing for web applications." }, { name: "BrowserStack", url: "https://www.browserstack.com/", description: "Test across 3000+ real devices and browsers." }, { name: "Lighthouse", url: "https://developers.google.com/web/tools/lighthouse", description: "Google's tool for performance & accessibility auditing." }, { name: "GitHub Copilot", url: "https://github.com/features/copilot", description: "Can write unit tests and end-to-end tests for you." } ], actionSteps: [ "Use your AI assistant to generate unit tests for your functions.", "Perform cross-browser testing using a service like BrowserStack.", "Run Lighthouse audits to check for performance, SEO, and accessibility issues.", "Manually test all user flows, such as sign-ups and form submissions.", "Use a tool like Responsively.app to check layouts on many devices at once." ], output: "A thoroughly tested, cross-browser compatible, and accessible webpage." },
    { step: 6, id: 'step-6', title: "Deployment and Hosting", icon: Globe, objective: "Make the webpage accessible to users worldwide through reliable hosting services.", importance: "Proper deployment ensures your website is available 24/7 with good performance and security. Modern platforms make this a one-click process.", tools: [ { name: "Vercel", url: "https://vercel.com/", description: "Optimized for modern frontend frameworks with automatic CI/CD." }, { name: "Netlify", url: "https://www.netlify.com/", description: "Simple drag-and-drop or Git-based deployment with CDN." }, { name: "GitHub Pages", url: "https://pages.github.com/", description: "Free hosting for static sites from your GitHub repository." }, { name: "Cloudflare Pages", url: "https://pages.cloudflare.com/", description: "Fast global deployment with built-in security features." } ], actionSteps: [ "Choose a hosting service that fits your project's needs.", "Connect your GitHub repository for continuous deployment.", "Set up your custom domain name and configure DNS records.", "Ensure an SSL certificate is automatically applied for HTTPS.", "Monitor your live deployment for uptime and performance." ], output: "A live webpage accessible via a custom domain with SSL security." }
];
const additionalResources = [
  { category: "Learning Platforms", tools: [{ name: "freeCodeCamp", url: "https://www.freecodecamp.org/" }, { name: "Codecademy", url: "https://www.codecademy.com/" }, { name: "Coursera", url: "https://www.coursera.org/" }] },
  { category: "Design Resources", tools: [{ name: "Google Fonts", url: "https://fonts.google.com/" }, { name: "Coolors", url: "https://coolors.co/" }, { name: "Feather Icons", url: "https://feathericons.com/" }] },
  { category: "Developer Tools", tools: [{ name: "Git", url: "https://git-scm.com/" }, { name: "Prettier", url: "https://prettier.io/" }, { name: "ESLint", url: "https://eslint.org/" }] }
];
const tocLinks = [
  { href: "#introduction", title: "Introduction" },
  { href: "#core-principles", title: "Core Principles" },
  { href: "#traditional-development", title: "Traditional Path" },
  { href: "#what-you-can-create", title: "AI Capability Matrix" },
  { href: "#development-guide", title: "Dev Protocol" },
  ...developmentSteps.map(step => ({ href: `#step-${step.step}`, title: `${step.step}. ${step.title}`, isSubItem: true })),
  { href: "#app-development", title: "Mobile & Beyond" },
  { href: "#call-to-action", title: "Execute Order" },
];

// Main Component
const AnyoneCanDevelop = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('beginner');
  const [activeAppDevTab, setActiveAppDevTab] = useState('react-native');
  const [theme, setTheme] = useState('dark'); 

  // Simplified Theme Management for the Redline theme
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark'); // Force dark mode for this aesthetic
    setTheme('dark');
  }, []);

  const toggleTheme = () => {
    // In this theme, the toggler just swaps an icon, no actual light/dark swap
  };

  const TableOfContents = () => (
    <div className="p-4 bg-neutral-900 border border-white/10 rounded-sm shadow-xl shadow-black/50">
      <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-3 border-b border-white/10 pb-2 flex items-center gap-2"><Command className="w-3 h-3" />ACCESS_LOG</h3>
      <nav>
        <ul className="space-y-1">
          {tocLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={clsx(
                  "block font-mono text-[11px] uppercase tracking-widest transition-colors py-1",
                  'isSubItem' in link && link.isSubItem ? 
                    'pl-4 border-l-2 ml-1 border-neutral-700/50 text-neutral-500 hover:text-red-400 hover:border-red-600' : 
                    'font-bold text-white hover:text-red-600'
                )}
                onClick={() => setSidebarOpen(false)}
              >
                {link.title.toUpperCase().replace(/[\s&]/g, '_')}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
  
  // Back to Top Logic 
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  useEffect(() => {
    const checkScrollTop = () => setShowBackToTop(window.pageYOffset > 400);
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col font-sans selection:bg-red-600 selection:text-black text-white">
      
      {/* 1. CUSTOM SYSTEM HEADER (REDLINE_DB Theme) */}
        <header className="sticky top-0 z-40 w-full bg-neutral-950/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50">
            <div className="max-w-[1920px] mx-auto px-6 h-16 flex items-center justify-between">
                
                {/* Left: Breadcrumb / Identity */}
                <div className="flex items-center gap-6">
                    <Link to="/" className="group flex items-center gap-3">
                       <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                          <Terminal className="w-4 h-4 text-white" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-sm font-bold text-white leading-none tracking-tight">REDLINE_DB</span>
                          <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest group-hover:text-red-600 transition-colors">Protocol_Guide</span>
                       </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600">
                       <span>/</span>
                       <Link to="/" className="hover:text-white transition-colors">CORE_ARCHIVE</Link>
                       <span>/</span>
                       <span className="text-red-600">AI_DEVOPS_MANUAL</span>
                    </div>
                </div>

                {/* Right: Toggler & Menu */}
                <div className="flex items-center gap-2">
                    <div className="hidden md:flex flex-col items-end">
                       <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">System</span>
                       <span className="text-sm font-bold text-green-500 font-mono flex items-center gap-1"><Activity className="w-3 h-3 animate-pulse" /> ONLINE</span>
                    </div>
                    
                    {/* Theme Toggler Button (Placeholder in this theme) */}
                    <Button onClick={toggleTheme} variant="ghost" size="icon" className="text-white hover:bg-neutral-800" aria-label="Toggle Theme">
                      <Command className="h-5 w-5 text-red-600" />
                    </Button>
                    
                    <div className="lg:hidden">
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-white hover:bg-neutral-800">
                        <Menu className="h-6 w-6 text-red-600" />
                        </Button>
                    </div>
                </div>
            </div>
        </header>


        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:gap-8 xl:gap-12">
            
            {/* --- MAIN CONTENT AREA --- */}
            <main className="flex-1 min-w-0">
              
              {/* --- HERO SECTION --- */}
              <section className="mb-16">
                <Badge className="mb-4 bg-red-900/40 text-red-300 font-mono uppercase text-[10px] tracking-widest border border-red-700/50">AI_ASSISTED_ENGINEERING</Badge>
                <h1 className="text-4xl lg:text-5xl font-mono font-bold tracking-tight text-white mb-6 leading-tight uppercase">
                  <span className="text-red-600">EXECUTE</span> DEVOPS PROTOCOL
                </h1>
                <p className="text-sm font-mono text-neutral-400 max-w-4xl border-l-2 border-red-600/50 pl-3">
                  A high-level, step-by-step guide to building professional software with augmented intelligence. This manual supports rapid deployment for all skill tiers.
                </p>
              </section>

              {/* --- INTRODUCTION --- */}
              <div id="introduction" className="mb-16 scroll-mt-24">
                <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-6 uppercase flex items-center gap-2"><BookOpen className="w-4 h-4"/>// CORE_MANUAL_ACCESS</h2>
                <p className="text-sm font-mono text-neutral-300 leading-relaxed bg-neutral-900/50 p-4 border border-white/10 shadow-inner">
                  The world of software development is undergoing a paradigm shift. With the rise of powerful AI tools, the ability to create beautiful, functional websites and applications is no longer limited to seasoned coders. This guide serves as a comprehensive roadmap, demystifying the process from start to finish. We'll explore how to leverage AI as a creative partner to streamline planning, design, coding, testing, and deployment, empowering you to bring your digital ideas to life with unprecedented speed and ease.
                </p>
              </div>

              {/* --- CORE PRINCIPLES --- (DATABLOCKS) */}
              <section id="core-principles" className="mb-16 scroll-mt-24">
                <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-8 uppercase flex items-center gap-2"><Target className="w-4 h-4"/>// PRIME_DIRECTIVES</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {corePrinciples.map((principle, index) => {
                    const IconComponent = principle.icon;
                    return (
                      <div key={index} className="bg-neutral-900/50 p-5 rounded-sm border border-neutral-700/50 shadow-md shadow-black/50 hover:shadow-red-600/20 hover:border-red-600/50 transition-all duration-300 group">
                        <div className="w-8 h-8 mb-3 rounded-full flex items-center justify-center bg-red-600/20 border border-red-600/50">
                           <IconComponent className="w-5 h-5 text-red-400 group-hover:text-red-200 transition-transform" />
                        </div>
                        <h3 className="font-mono font-bold text-base text-white mb-2 uppercase">{principle.title.replace(/\s/g, '_')}</h3>
                        <p className="text-neutral-500 text-xs font-mono leading-relaxed border-l border-neutral-700/50 pl-2">
                           &gt; {principle.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* --- TRADITIONAL DEVELOPMENT --- */}
              <section id="traditional-development" className="mb-16 scroll-mt-24">
                <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-8 uppercase flex items-center gap-2"><Layers className="w-4 h-4"/>// LEGACY_STACK_REFERENCE</h2>
                <div className="flex flex-col md:flex-row gap-8 bg-neutral-900/50 p-6 rounded-sm border border-neutral-700/50 shadow-md">
                  <div className="flex-1">
                    <p className="text-neutral-400 font-mono mb-6 text-sm border-l-2 border-white/10 pl-3">{traditionalDevelopment.description}</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {traditionalDevelopment.pillars.map(pillar => (
                        <div key={pillar.title} className="bg-black/50 p-3 rounded-sm border border-neutral-700/50">
                          <h4 className="font-mono font-bold text-sm text-white uppercase flex items-center gap-2"><Database className="w-3 h-3 text-red-600" />{pillar.title.replace(/\s/g, '_')}</h4>
                          <p className="text-xs text-neutral-500 font-mono mt-1 pl-5">{pillar.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-shrink-0 flex items-center justify-center">
                    <traditionalDevelopment.icon className="w-24 h-24 text-red-900/50 opacity-70" />
                  </div>
                </div>
              </section>

              {/* --- WHAT YOU CAN CREATE --- (TABBED INTERFACE) */}
              <section id="what-you-can-create" className="mb-16 scroll-mt-24">
                  <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-8 uppercase flex items-center gap-2"><Lightbulb className="w-4 h-4"/>// AI_CAPABILITY_MATRIX</h2>
                  <div className="bg-neutral-900 border border-neutral-700/50 rounded-sm shadow-lg">
                      <div className="flex p-2 border-b border-neutral-700/50 bg-black/50">
                          {skillLevels.map(level => (
                              <button
                                  key={level.id}
                                  onClick={() => setActiveTab(level.id)}
                                  className={clsx('px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all w-full md:w-auto rounded-sm',
                                      activeTab === level.id 
                                          ? 'bg-red-600 text-white shadow-md shadow-red-900/50' 
                                          : 'text-neutral-400 hover:bg-neutral-800'
                                  )}
                              >
                                  {level.level.replace(/\s/g, '_')}
                              </button>
                          ))}
                      </div>
                      <div className="p-6 min-h-[300px]">
                          {skillLevels.map(level => {
                              const IconComponent = level.icon;
                              return (
                                  <div key={level.id} className={activeTab === level.id ? 'block animate-fade-in' : 'hidden'}>
                                      <div className="flex flex-col md:flex-row items-start gap-6">
                                          <div className="w-12 h-12 bg-red-600 rounded-sm flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-900/50">
                                              <IconComponent className="w-6 h-6 text-white" />
                                          </div>
                                          <div className="flex-1">
                                              <h3 className="text-xl font-mono font-bold text-white mb-2 uppercase">{level.level.replace(/\s/g, '_')}:_PROTOCOL</h3>
                                              <p className="text-neutral-400 font-mono leading-relaxed mb-4 text-sm">{level.description}</p>
                                              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 pt-3 border-t border-neutral-700/50">
                                                  {level.examples.map((example, idx) => (
                                                      <div key={idx} className="flex items-center gap-2">
                                                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0"/>
                                                          <span className="text-xs font-mono text-neutral-300">{example.toUpperCase().replace(/\s/g, '_')}</span>
                                                      </div>
                                                  ))}
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              );
                          })}
                      </div>
                  </div>
              </section>

              {/* --- DEVELOPMENT GUIDE (STEP-BY-STEP) --- */}
              <section id="development-guide" className="mb-16 scroll-mt-24">
                <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-8 uppercase flex items-center gap-2"><Code className="w-4 h-4"/>// DEVOPS_EXECUTION_PROTOCOL</h2>
                <div className="space-y-8">
                  {developmentSteps.map((step) => {
                    return (
                      <div id={step.id} key={step.step} className="scroll-mt-24">
                        <Card className="bg-neutral-900 border-white/10 shadow-lg shadow-black/50">
                          <CardContent className="p-6 md:p-8">
                            
                            {/* Step Header */}
                            <div className="mb-6 pb-4 border-b border-white/10">
                                <Badge className="mb-2 bg-red-900/40 text-red-300 font-mono uppercase text-[10px] tracking-widest border border-red-700/50">STEP_{step.step}_INITIATED</Badge>
                                <div className="flex items-start gap-4">
                                  <div className="w-8 h-8 bg-red-600 flex items-center justify-center flex-shrink-0 rounded-sm shadow-md shadow-red-900/50">
                                    <span className="font-bold text-white font-mono">{step.step}</span>
                                  </div>
                                  <div className="flex-1">
                                    <h3 className="text-xl font-mono font-bold text-white uppercase mb-1">{step.title.replace(/\s/g, '_')}</h3>
                                    <p className="text-sm font-mono text-neutral-400">{step.objective}</p>
                                  </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                              <div className="bg-neutral-800/50 border-l-4 border-red-600 rounded-r-sm p-3">
                                <p className="text-xs font-mono text-neutral-300">
                                  <span className="text-red-400 font-bold">IMPORTANCE:</span> {step.importance}
                                </p>
                              </div>
                              
                              {/* Tools */}
                              <div>
                                 <h4 className="font-mono text-sm text-red-400 mb-3 flex items-center gap-2"><Server className="w-4 h-4 text-red-600"/>// TOOL_CATALOG_SCAN</h4>
                                 <div className="grid sm:grid-cols-2 gap-3">
                                    {step.tools.map((tool, index) => (
                                        <a href={tool.url} target="_blank" rel="noopener noreferrer" key={index} 
                                           className="block bg-black/50 border border-neutral-700/50 rounded-sm p-3 hover:border-red-600/50 hover:shadow-lg transition-all group">
                                            <div className="flex items-center justify-between mb-1">
                                                <h5 className="font-mono font-bold text-sm text-white uppercase">{tool.name.replace(/\s/g, '_')}</h5>
                                                <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-red-400 transition-colors" />
                                            </div>
                                            <p className="text-xs font-mono text-neutral-500">{tool.description}</p>
                                        </a>
                                    ))}
                                 </div>
                              </div>

                              {/* Action Steps */}
                              <div>
                                <h4 className="font-mono text-sm text-red-400 mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-red-600"/>// ACTION_QUEUE</h4>
                                <div className="bg-neutral-950/70 border border-neutral-700/50 rounded-sm p-4 shadow-inner">
                                  <ol className="list-decimal list-outside ml-5 space-y-2">
                                    {step.actionSteps.map((action, index) => (
                                      <li key={index} className="text-xs font-mono text-neutral-300">{action}</li>
                                    ))}
                                  </ol>
                                </div>
                              </div>

                              {/* Output */}
                              <div className="bg-green-900/20 border-l-4 border-green-500 rounded-r-sm p-3">
                                  <h4 className="font-mono text-sm font-bold text-green-400 mb-1 flex items-center">
                                      <Monitor className="w-4 h-4 mr-2" />
                                      EXPECTED_OUTPUT:
                                  </h4>
                                  <p className="text-green-500 text-xs font-mono pl-6">{step.output}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* --- APP DEVELOPMENT --- */}
              <section id="app-development" className="mb-16 scroll-mt-24">
                <h2 className="text-xl font-mono font-bold text-red-600 border-b border-white/10 pb-2 mb-8 uppercase flex items-center gap-2"><Smartphone className="w-4 h-4"/>// MOBILE_DEPLOYMENT_HUB</h2>
                <div className="bg-neutral-900 border border-neutral-700/50 rounded-sm shadow-lg">
                    <div className="flex p-2 border-b border-neutral-700/50 bg-black/50">
                        {appDevelopment.map(tech => (
                            <button
                                key={tech.id}
                                onClick={() => setActiveAppDevTab(tech.id)}
                                className={clsx('px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all w-full md:w-auto rounded-sm',
                                    activeAppDevTab === tech.id 
                                        ? 'bg-neutral-700 text-white shadow-md' 
                                        : 'text-neutral-400 hover:bg-neutral-800'
                                )}
                            >
                                {tech.title.replace(/\s/g, '_')}
                            </button>
                        ))}
                    </div>
                    <div className="p-6 min-h-[300px]">
                      {appDevelopment.map(tech => {
                        const IconComponent = tech.icon;
                        return (
                          <div key={tech.id} className={activeAppDevTab === tech.id ? 'block animate-fade-in' : 'hidden'}>
                            <div className="flex flex-col md:flex-row items-start gap-6">
                              <div className="w-12 h-12 bg-neutral-800 rounded-sm flex items-center justify-center flex-shrink-0 border border-neutral-700/50">
                                  <IconComponent className="w-6 h-6 text-neutral-400" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-xl font-mono font-bold text-white mb-2 uppercase">{tech.title.replace(/\s/g, '_')}_PROTOCOL</h3>
                                <p className="text-neutral-400 font-mono leading-relaxed mb-4 text-sm">{tech.description}</p>
                                <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-neutral-700/50">
                                    <div>
                                        <h4 className="font-bold text-xs mb-2 text-red-400 border-b border-dashed border-neutral-700/50 pb-1 uppercase font-mono">Key_Advantages:</h4>
                                        <ul className="space-y-2">
                                            {tech.points.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-xs font-mono text-neutral-300">
                                                    <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0"/>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xs mb-2 text-red-400 border-b border-dashed border-neutral-700/50 pb-1 uppercase font-mono">Core_Toolchain:</h4>
                                        <ul className="space-y-2">
                                            {tech.tools.map((tool, idx) => (
                                                <li key={idx} className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                                                    <Zap className="w-3 h-3 text-red-500 flex-shrink-0"/>
                                                    <span>{tool}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                </div>
              </section>

              {/* --- CALL TO ACTION --- */}
              <section id="call-to-action" className="scroll-mt-24">
                <Card className="bg-red-900/30 border border-red-600/50 text-white overflow-hidden shadow-2xl shadow-red-900/50">
                  <CardContent className="p-8 lg:p-12 text-center relative">
                    {/* Decorative Elements */}
                    <div className="absolute inset-0 bg-white/5 opacity-5 pointer-events-none" />
                    <div className="relative z-10">
                      <Rocket className="w-10 h-10 mx-auto mb-4 text-red-400 drop-shadow-md" />
                      <h2 className="text-2xl font-mono font-bold mb-4 uppercase">EXECUTE_ORDER_66_DEVELOPMENT</h2>
                      <p className="text-red-100 font-mono mb-6 text-sm max-w-2xl mx-auto">
                        THE TOOLS AND KNOWLEDGE ARE AT YOUR FINGERTIPS. INITIATE YOUR DEVELOPMENT JOURNEY TODAY AND TRANSFORM YOUR IDEAS INTO REALITY.
                      </p>
                      <div className="flex flex-wrap justify-center gap-4">
                        <Button size="lg" className="bg-white text-red-600 hover:bg-neutral-200 border border-red-600 font-mono font-bold uppercase" asChild>
                          <a href="https://v0.dev/" target="_blank" rel="noopener noreferrer">
                            <ArrowUpRight className="w-4 h-4 mr-2" /> INIT_V0_SCAN
                          </a>
                        </Button>
                        <Button size="lg" variant="outline" className="border-red-600 text-red-300 hover:bg-red-900/40 font-mono font-bold uppercase" asChild>
                          <a href="https://replit.com/ai" target="_blank" rel="noopener noreferrer">
                            <Terminal className="w-4 h-4 mr-2" /> EXECUTE_REPLIT_CMD
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </main>

            {/* --- SIDEBAR/TOC --- */}
            <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0 py-12">
              <div className="sticky top-24 space-y-8">
                <TableOfContents />
                
                {/* Quick Resources */}
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-4 px-4 border-b border-white/10 pb-2 flex items-center gap-2"><Hash className="w-3 h-3" />QUICK_ACCESS_NODES</h3>
                  <div className="space-y-4">
                      {additionalResources.map(category => (
                          <div key={category.category} className="p-4 bg-neutral-900 border border-neutral-700/50 rounded-sm shadow-md">
                              <h4 className="text-xs font-mono font-bold text-red-400 uppercase mb-2">{category.category.replace(/\s/g, '_')}</h4>
                              <div className="space-y-2">
                                  {category.tools.map(tool => (
                                      <a href={tool.url} target="_blank" rel="noopener noreferrer" key={tool.name} className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-red-400 transition-colors">
                                          <ExternalLink className="w-3 h-3 text-neutral-600 flex-shrink-0" /> {tool.name.toUpperCase().replace(/\s/g, '_')}
                                      </a>
                                  ))}
                              </div>
                          </div>
                      ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* --- MOBILE SIDEBAR/DRAWER (Themed) --- */}
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/70" onClick={() => setSidebarOpen(false)}>
            <div className="absolute top-0 right-0 h-full bg-neutral-950 w-80 shadow-2xl p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="sticky top-0 bg-neutral-950 -mt-6 -mx-6 mb-4 px-6 pt-6 pb-4 border-b border-neutral-800">
                <h3 className="font-mono font-bold text-red-600 uppercase">System_Navigation</h3>
              </div>
              <TableOfContents />
              <div className="mt-8 border-t border-neutral-800 pt-6">
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-red-600 mb-4">QUICK_ACCESS_NODES</h3>
                <div className="space-y-4">
                  {additionalResources.map(category => (
                    <div key={category.category} className="p-4 bg-neutral-900 border border-neutral-700/50 rounded-sm">
                      <h4 className="text-xs font-mono font-bold text-red-400 uppercase mb-2">{category.category.replace(/\s/g, '_')}</h4>
                      <div className="space-y-2">
                        {category.tools.map(tool => (
                          <a href={tool.url} target="_blank" rel="noopener noreferrer" key={tool.name} className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-red-400 transition-colors">
                            <ExternalLink className="w-3 h-3 text-neutral-600 flex-shrink-0" /> {tool.name.toUpperCase().replace(/\s/g, '_')}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Back to Top Button (re-used from Roadmaps) */}
        {showBackToTop && (
            <Button 
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 h-12 w-12 rounded-sm bg-red-600/90 p-3 text-white shadow-lg shadow-red-900/50 transition-transform duration-200 ease-in-out hover:bg-red-600 hover:scale-105 hover:shadow-red-600/70 z-50"
                aria-label="Go to top"
            >
                <ArrowUp className="h-6 w-6 animate-pulse" />
            </Button>
        )}
        
      {/* Assuming a Footer component exists */}
      {/* <Footer /> */}
    </div>
  );
};

export default AnyoneCanDevelop;