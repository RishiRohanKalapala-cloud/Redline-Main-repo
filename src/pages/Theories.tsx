import React from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer"; // Assuming Footer exists
import { Button } from "@/components/ui/button";
import { 
    BookOpen, Clock, Brain, Cpu, Zap, Lightbulb, Server, CheckCircle, BrainCircuit, Atom, FlaskConical, Network, Terminal, ArrowUp, ArrowUpRight, Hash
} from "lucide-react";
// Assuming you have no Vercel Analytics setup in this themed context. If you do, you should re-import it.
// import { Analytics } from "@vercel/analytics/react"; 


// --- All original data is preserved ---
const theoryCategories = [
    {
      category: "First Year - Mathematical & Scientific Foundations",
      icon: Atom,
      theories: [
        { id: "set-theory", title: "Set Theory and Mathematical Logic", description: "Fundamental concepts of sets, relations, functions, and logical reasoning", difficulty: "Beginner", readTime: "45 min", applications: "Database design, Programming logic", year: "1st Year" },
        { id: "number-theory", title: "Number Theory Fundamentals", description: "Prime numbers, modular arithmetic, and cryptographic applications", difficulty: "Intermediate", readTime: "50 min", applications: "Cryptography, Computer Security", year: "1st Year" },
        { id: "linear-algebra", title: "Linear Algebra Theory", description: "Vector spaces, matrices, eigenvalues, and linear transformations", difficulty: "Intermediate", readTime: "60 min", applications: "Computer Graphics, Machine Learning", year: "1st Year" },
        { id: "calculus-engineering", title: "Calculus in Engineering", description: "Differential and integral calculus applications in engineering problems", difficulty: "Intermediate", readTime: "55 min", applications: "Signal Processing, Control Systems", year: "1st Year" },
        { id: "physics-computation", title: "Physics of Computation", description: "Physical principles underlying computational processes and electronic devices", difficulty: "Beginner", readTime: "40 min", applications: "Hardware Design, Quantum Computing", year: "1st Year" },
        { id: "chemistry-materials", title: "Chemistry in Materials Science", description: "Chemical bonding, properties of materials used in computing systems", difficulty: "Beginner", readTime: "35 min", applications: "Semiconductor Design, Battery Technology", year: "1st Year" },
        { id: "boolean-algebra", title: "Boolean Algebra Theory", description: "Fundamental operations, laws, and simplification techniques", difficulty: "Beginner", readTime: "40 min", applications: "Digital Circuit Design, Logic Gates", year: "1st Year" }
      ]
    },
    {
      category: "Second Year - Computer Science Fundamentals",
      icon: Cpu,
      theories: [
        { id: "computational-complexity", title: "Computational Complexity Theory", description: "Study of P vs NP problems, complexity classes, and algorithmic efficiency analysis", difficulty: "Advanced", readTime: "75 min", applications: "Algorithm Design, Optimization", year: "2nd Year" },
        { id: "automata-theory", title: "Automata Theory", description: "Finite state machines, regular expressions, context-free grammars, and formal languages", difficulty: "Intermediate", readTime: "65 min", applications: "Compiler Design, Pattern Matching", year: "2nd Year" },
        { id: "graph-theory", title: "Graph Theory Applications", description: "Mathematical study of graphs, algorithms for connectivity, shortest paths, and network analysis", difficulty: "Intermediate", readTime: "70 min", applications: "Social Networks, Route Planning", year: "2nd Year" },
        { id: "information-theory", title: "Information Theory", description: "Entropy, data compression, error correction, and information transmission principles", difficulty: "Advanced", readTime: "60 min", applications: "Data Compression, Communication Systems", year: "2nd Year" },
        { id: "probability-computing", title: "Probability Theory in Computing", description: "Random variables, probability distributions, and stochastic processes", difficulty: "Intermediate", readTime: "55 min", applications: "Machine Learning, Statistical Analysis", year: "2nd Year" },
        { id: "digital-logic", title: "Digital Logic Design Theory", description: "Combinational and sequential circuit design principles", difficulty: "Intermediate", readTime: "50 min", applications: "Processor Design, Digital Systems", year: "2nd Year" },
        { id: "data-structure-theory", title: "Data Structure Theory", description: "Abstract data types, complexity analysis, and optimal data organization", difficulty: "Intermediate", readTime: "65 min", applications: "Database Systems, Algorithm Implementation", year: "2nd Year" },
        { id: "computer-architecture", title: "Computer Architecture Theory", description: "Von Neumann architecture, instruction sets, and processor design principles", difficulty: "Advanced", readTime: "80 min", applications: "Processor Design, System Optimization", year: "2nd Year" }
      ]
    },
    {
      category: "Third Year - Software Engineering & Systems",
      icon: Network,
      theories: [
        { id: "solid-principles", title: "SOLID Principles", description: "Five fundamental design principles for writing maintainable and scalable object-oriented software", difficulty: "Intermediate", readTime: "45 min", applications: "Software Architecture, Code Quality", year: "3rd Year" },
        { id: "design-patterns", title: "Design Patterns Theory", description: "Reusable solutions to commonly occurring problems in software design and architecture", difficulty: "Advanced", readTime: "90 min", applications: "Framework Development, System Design", year: "3rd Year" },
        { id: "software-architecture", title: "Software Architecture Patterns", description: "High-level structural patterns including MVC, MVP, MVVM, and microservices architecture", difficulty: "Advanced", readTime: "85 min", applications: "Enterprise Applications, Web Services", year: "3rd Year" },
        { id: "database-theory", title: "Database Theory", description: "Relational algebra, normalization theory, transaction processing, and ACID properties", difficulty: "Advanced", readTime: "75 min", applications: "Database Design, Data Management", year: "3rd Year" },
        { id: "network-protocol", title: "Network Protocol Theory", description: "OSI model, TCP/IP stack, routing algorithms, and network security principles", difficulty: "Advanced", readTime: "70 min", applications: "Network Design, Internet Protocols", year: "3rd Year" },
        { id: "operating-system", title: "Operating System Theory", description: "Process management, memory allocation, file systems, and concurrent programming", difficulty: "Advanced", readTime: "80 min", applications: "System Programming, Resource Management", year: "3rd Year" },
        { id: "compiler-design", title: "Compiler Design Theory", description: "Lexical analysis, parsing, code generation, and optimization techniques", difficulty: "Advanced", readTime: "95 min", applications: "Programming Languages, Code Optimization", year: "3rd Year" },
        { id: "distributed-systems", title: "Distributed Systems Theory", description: "Consistency models, consensus algorithms, and fault tolerance in distributed computing", difficulty: "Advanced", readTime: "85 min", applications: "Cloud Computing, Blockchain", year: "3rd Year" },
        { id: "cryptography-theory", title: "Cryptography Theory", description: "Mathematical foundations of encryption, digital signatures, and security protocols", difficulty: "Advanced", readTime: "80 min", applications: "Information Security, Blockchain", year: "3rd Year" }
      ]
    },
    {
      category: "Fourth Year - Advanced Technologies & Specialization",
      icon: Zap,
      theories: [
        { id: "machine-learning-theory", title: "Machine Learning Theory", description: "Statistical learning theory, bias-variance tradeoff, and generalization bounds", difficulty: "Advanced", readTime: "100 min", applications: "AI Systems, Data Science", year: "4th Year" },
        { id: "ai-foundations", title: "Artificial Intelligence Foundations", description: "Search algorithms, knowledge representation, reasoning, and planning", difficulty: "Advanced", readTime: "110 min", applications: "Expert Systems, Robotics", year: "4th Year" },
        { id: "deep-learning-theory", title: "Deep Learning Theory", description: "Neural network architectures, backpropagation, and optimization in deep networks", difficulty: "Advanced", readTime: "120 min", applications: "Computer Vision, NLP", year: "4th Year" },
        { id: "quantum-computing", title: "Quantum Computing Theory", description: "Quantum mechanics principles, quantum algorithms, and quantum supremacy", difficulty: "Expert", readTime: "130 min", applications: "Quantum Algorithms, Cryptography", year: "4th Year" },
        { id: "blockchain-theory", title: "Blockchain Technology Theory", description: "Distributed ledger technology, consensus mechanisms, and smart contracts", difficulty: "Advanced", readTime: "85 min", applications: "Cryptocurrency, Decentralized Apps", year: "4th Year" },
        { id: "computer-vision", title: "Computer Vision Theory", description: "Image processing, feature extraction, and pattern recognition algorithms", difficulty: "Advanced", readTime: "95 min", applications: "Image Analysis, Autonomous Systems", year: "4th Year" },
        { id: "nlp-theory", title: "Natural Language Processing Theory", description: "Linguistic theory, statistical models, and language understanding algorithms", difficulty: "Advanced", readTime: "90 min", applications: "Chatbots, Translation Systems", year: "4th Year" },
        { id: "game-theory", title: "Game Theory in Computing", description: "Strategic decision making, mechanism design, and algorithmic game theory", difficulty: "Advanced", readTime: "75 min", applications: "Resource Allocation, Network Security", year: "4th Year" },
        { id: "cloud-computing-theory", title: "Cloud Computing Theory", description: "Virtualization, service models, scalability, and cloud architecture patterns", difficulty: "Advanced", readTime: "80 min", applications: "Cloud Services, DevOps", year: "4th Year" },
        { id: "iot-theory", title: "Internet of Things Theory", description: "Sensor networks, edge computing, and IoT system architecture", difficulty: "Intermediate", readTime: "70 min", applications: "Smart Cities, Industrial IoT", year: "4th Year" }
      ]
    },
    {
      category: "Research & Emerging Technologies",
      icon: Lightbulb,
      theories: [
        { id: "bioinformatics", title: "Bioinformatics Theory", description: "Computational methods for analyzing biological data and genomic sequences", difficulty: "Advanced", readTime: "85 min", applications: "Drug Discovery, Genetic Analysis", year: "Research" },
        { id: "neuromorphic-computing", title: "Neuromorphic Computing", description: "Brain-inspired computing architectures and spike-based neural networks", difficulty: "Expert", readTime: "95 min", applications: "AI Hardware, Cognitive Computing", year: "Research" },
        { id: "edge-computing", title: "Edge Computing Theory", description: "Distributed computing paradigms and latency-sensitive applications", difficulty: "Advanced", readTime: "70 min", applications: "IoT Systems, Real-time Processing", year: "Research" },
        { id: "augmented-reality", title: "Augmented Reality Theory", description: "Computer vision, 3D rendering, and human-computer interaction principles", difficulty: "Advanced", readTime: "80 min", applications: "AR Applications, Mixed Reality", year: "Research" },
        { id: "robotics-theory", title: "Robotics Theory", description: "Kinematics, dynamics, control systems, and autonomous navigation", difficulty: "Advanced", readTime: "100 min", applications: "Autonomous Robots, Industrial Automation", year: "Research" },
        { id: "green-computing", title: "Green Computing Theory", description: "Energy-efficient computing, sustainable technology, and environmental impact", difficulty: "Intermediate", readTime: "60 min", applications: "Sustainable Tech, Energy Optimization", year: "Research" }
      ]
    }
];

// --- Themed Styling Functions ---
const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-emerald-400 border-emerald-600/30 bg-emerald-900/20";
      case "Intermediate": return "text-amber-400 border-amber-600/30 bg-amber-900/20";
      case "Advanced": return "text-red-400 border-red-600/30 bg-red-900/20";
      case "Expert": return "text-purple-400 border-purple-600/30 bg-purple-900/20";
      default: return "text-neutral-500 border-neutral-700/30 bg-neutral-900/20";
    }
};

const getYearClass = (year: string) => {
    switch (year) {
      case "1st Year": return "text-cyan-400 border-cyan-600/30 bg-cyan-900/20";
      case "2nd Year": return "text-blue-400 border-blue-600/30 bg-blue-900/20";
      case "3rd Year": return "text-indigo-400 border-indigo-600/30 bg-indigo-900/20";
      case "4th Year": return "text-rose-400 border-rose-600/30 bg-rose-900/20";
      case "Research": return "text-gray-400 border-gray-600/30 bg-gray-900/20";
      default: return "text-neutral-500 border-neutral-700/30 bg-neutral-900/20";
    }
};

const Theories = () => {
    const totalTheories = theoryCategories.reduce((sum, cat) => sum + cat.theories.length, 0);

    // Placeholder for Back to Top logic if needed
    const [showBackToTop, setShowBackToTop] = React.useState(false);

    React.useEffect(() => {
        const checkScrollTop = () => {
            setShowBackToTop(window.pageYOffset > 400);
        };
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
                       <span className="text-red-600">Theory</span>
                    </div>
                </div>

                {/* Right: Global Stats */}
                <div className="flex items-center gap-6">
                     <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Protocols</span>
                        <span className="text-sm font-bold text-white font-mono">{totalTheories}</span>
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
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-red-600 uppercase mb-2">
                    THEORETICAL_FOUNDATION_ARCHIVE
                </h2>
                <p className="text-sm font-mono text-neutral-500 max-w-3xl mx-auto">
                    ACCESS LEVEL: CORE. FUNDAMENTAL CONCEPTS OF COMPUTER SCIENCE & ENGINEERING.
                </p>
            </div>

            {theoryCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <section key={categoryIndex} className="mb-16">
                  <div className="flex items-center mb-6 pb-3 border-b-4 border-red-600/50">
                    <IconComponent className="w-6 h-6 text-red-600 mr-4" />
                    <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">
                      // {category.category.toUpperCase().replace(/\s/g, '_')}
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.theories.map((theory, theoryIndex) => (
                      <Link to={`/theory/${theory.id}`} key={theoryIndex} className="block group">
                        <div 
                            className="group relative bg-black border border-white/10 flex flex-col hover:border-red-600/50 transition-all duration-300 h-full overflow-hidden"
                        >
                            {/* Hover Holographic Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                            
                            <div className="p-5 flex flex-col flex-grow relative z-10">
                                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 border w-fit mb-3 ${getYearClass(theory.year)}`}>
                                    {theory.year.toUpperCase().replace(/\s/g, '_')}
                                </span>

                                <h3 className="font-bold text-white text-base leading-snug mb-2 group-hover:text-red-500 transition-colors line-clamp-2">
                                    {theory.title}
                                </h3>
                                <p className="text-xs text-neutral-400 leading-relaxed mb-4 flex-grow line-clamp-3 font-mono border-l-2 border-white/10 pl-3">
                                    {theory.description}
                                </p>
                                
                                <div className="mt-auto pt-4 border-t border-white/10 relative">
                                    <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2">APPLICATIONS:</div>
                                    <div className="text-xs font-mono text-red-400">
                                      {theory.applications}
                                    </div>
                                </div>
                              
                              <div className="flex items-center justify-between text-xs mt-4 pt-3 border-t border-white/10">
                                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 border ${getDifficultyClass(theory.difficulty)}`}>
                                  {theory.difficulty}
                                </span>
                                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-neutral-500">
                                  <Clock className="w-3 h-3" />
                                  {theory.readTime}
                                </div>
                              </div>
                            </div>

                            {/* Corner Decors */}
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Effective Study Methodology (Themed System Block) */}
            <section className="mt-12">
                <div className="bg-black border border-red-600/50 rounded-sm shadow-xl shadow-red-900/20">
                    <div className="p-6">
                        <h2 className="text-xl font-mono font-bold text-red-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2 flex items-center gap-3">
                           <BrainCircuit className="w-5 h-5 text-red-600" />
                           // METHODOLOGY_PROTOCOL_TIPS
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 pt-0">
                        <div>
                            <h3 className="font-mono text-sm text-neutral-200 mb-3 uppercase border-b border-white/10 pb-1">CONCEPTUAL_MATRIX</h3>
                            <ul className="space-y-3 text-xs font-mono text-neutral-400">
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> START WITH CORE DEFINITIONS AND AXIOMS.</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> RELATE ABSTRACT IDEAS TO CONCRETE EXAMPLES.</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> VERBALIZE KNOWLEDGE TO TEST MASTERY.</li>
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-mono text-sm text-neutral-200 mb-3 uppercase border-b border-white/10 pb-1">APPLICATION_SEQUENCE</h3>
                            <ul className="space-y-3 text-xs font-mono text-neutral-400">
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> IMPLEMENT ALGORITHMS/MODELS (CODE EXECUTION).</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> SOLVE RELATED CHALLENGES ON EXTERNAL PLATFORMS.</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> ANALYZE REAL-WORLD CASE STUDIES FOR CONTEXT.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-mono text-sm text-neutral-200 mb-3 uppercase border-b border-white/10 pb-1">RETENTION_PROTOCOL</h3>
                            <ul className="space-y-3 text-xs font-mono text-neutral-400">
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> USE SPACED REPETITION FOR KEY FACTS.</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> BUILD UPON FOUNDATIONAL THEORIES LOGICALLY.</li>
                                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-1 shrink-0" /> REGULARLY CROSS-REFERENCE THEORETICAL AREAS.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
      </main>

        <footer className="bg-neutral-900 border-t border-white/10">
            <div className="max-w-[1920px] mx-auto px-6 py-4">
                <div className="text-center">
                    <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                        © {new Date().getFullYear()} REDLINE_DB - ALL RIGHTS RESERVED - SYSTEM PROTOCOL V1.2.
                    </p>
                </div>
            </div>
        </footer>
        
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

export default Theories;