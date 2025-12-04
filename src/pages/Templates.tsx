import React, { useState, useMemo } from 'react';
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, Github, Terminal, ArrowUpRight, Hash, Filter, Code as CodeIcon, ExternalLink } from "lucide-react";
import clsx from 'clsx';
// import { Analytics } from "@vercel/analytics/react"; // Keeping Analytics import commented out

// --- DATA FOR TEMPLATES ---
const allTemplates = [
  // Landing Pages
  { id: 5, title: "SaaS Landing Page", author: "Cruip", category: "Landing Page", description: "A free, modern landing page template for SaaS products, built with Tailwind CSS and React.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/cruip/open-react-template", demoUrl: "https://open-react-template.cruip.com/", tags: ["React", "Tailwind CSS"] },
  { id: 6, title: "AstroWind", author: "onWidget", category: "Landing Page", description: "Production-ready template for marketing websites built with Astro and Tailwind CSS.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/onwidget/astrowind", demoUrl: "https://astrowind.vercel.app/", tags: ["Astro", "Tailwind CSS"] },
  { id: 11, title: "Next.js SaaS Stripe Starter", author: "mickasmt", category: "Landing Page", description: "A starter kit to build a SaaS with Next.js, and manage payments with Stripe.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/mickasmt/next-saas-stripe-starter", demoUrl: "https://next-saas-stripe-starter.vercel.app/", tags: ["Next.js", "Stripe", "Prisma"] },
  { id: 12, title: "Simple Landing Page", author: "tuanphungcz", category: "Landing Page", description: "A clean landing page template built with basic HTML, CSS, and JavaScript.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/tuanphungcz/simple-landing-page", demoUrl: "https://tuanphungcz.github.io/simple-landing-page/", tags: ["HTML5", "CSS3", "JS"] },
  { id: 14, title: "Agency Website Template", author: "cruip", category: "Landing Page", description: "A stunning and professional website template for creative agencies and studios.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/cruip/open-purpose-template", demoUrl: "https://open-purpose-template.cruip.com/", tags: ["HTML5", "Tailwind CSS"] },
  
  // E-commerce
  { id: 15, title: "Next.js Commerce", author: "Vercel", category: "E-commerce", description: "The all-in-one starter kit for high-performance e-commerce sites.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/vercel/commerce", demoUrl: "https://demo.vercel.store/", tags: ["Next.js", "Headless"] },
  { id: 16, title: "Next.js Starter by Medusa", author: "Medusa.js", category: "E-commerce", description: "A production-ready Next.js starter for building a storefront with Medusa.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/medusajs/nextjs-starter-medusa", demoUrl: "https://next.medusajs.com/", tags: ["Next.js", "Medusa", "Stripe"] },
  { id: 17, title: "Hydrogen", author: "Shopify", category: "E-commerce", description: "Shopify's official React-based framework for building custom, headless storefronts.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/Shopify/hydrogen", demoUrl: "https://hydrogen.shopify.dev/", tags: ["React", "Shopify API", "Vite"] },
  { id: 18, title: "React Storefront", author: "Saleor", category: "E-commerce", description: "A GraphQL-first, high-performance e-commerce storefront for the Saleor platform.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/saleor/react-storefront", demoUrl: "https://react-storefront.saleor.io/", tags: ["Next.js", "GraphQL", "Saleor"] },
  { id: 24, title: "Next.js Boilerplate", author: "Teespring", category: "E-commerce", description: "An opinionated boilerplate for Next.js, featuring TypeScript, Redux, and more.",image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg",  githubUrl: "https://github.com/Teespring/nextjs-boilerplate", demoUrl: "https://github.com/Teespring/nextjs-boilerplate", tags: ["Next.js", "Redux", "TypeScript"] },

  // Portfolios
  { id: 2, title: "Spotlight", author: "Code-the-World", category: "Portfolio", description: "A sleek, dark-themed portfolio template for developers to showcase their projects.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/Code-the-World/Spotlight", demoUrl: "https://spotlight-dev.vercel.app/", tags: ["Next.js", "Framer Motion"] },
  { id: 4, title: "Minimal Portfolio", author: "Sridhar-C-25", category: "Portfolio", description: "An elegant portfolio that focuses on typography and content to make your work shine.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/sridhar-c-25/minimal-portfolio-website", demoUrl: "https://sridhar-c-25.github.io/minimal-portfolio-website/", tags: ["HTML5", "CSS3", "JS"] },
  { id: 20, title: "Portfolio Template", author: "Braydon Coyer", category: "Portfolio", description: "A highly polished personal portfolio template built with Next.js and Sanity CMS.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/braydoncoyer/portfolio-template", demoUrl: "https://braydoncoyer.dev/", tags: ["Next.js", "Sanity"] },
  { id: 21, title: "Portfolio v2", author: "Savio Martin", category: "Portfolio", description: "A stunning portfolio website built with Astro, featuring smooth animations.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/saviomartin/portfolio-v2", demoUrl: "https://v2.saviomartin.com/", tags: ["Astro", "Animations"] },
  { id: 22, title: "React Portfolio", author: "Chetan Verma", category: "Portfolio", description: "A modern and responsive portfolio template built with React and featuring a beautiful UI.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/chetanverma16/react-portfolio-template", demoUrl: "https://chetanverma.com/", tags: ["React", "Styled Comp."] },

  // Dashboards & Blogs
  { id: 1, title: "Taxonomy", author: "Vercel", category: "Dashboard", description: "An open-source app built with everything new in Next.js 13. A great starting point.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/vercel/taxonomy", demoUrl: "https://taxonomy.vercel.app/", tags: ["Next.js", "Auth"] },
  { id: 8, title: "Next.js Starter Blog", author: "timlrx", category: "Blog", description: "A feature-packed starter blog with MDX, search, and themes for content creators.", image: "https://www.bleepstatic.com/content/hl-images/2022/04/08/GitHub__headpic.jpg", githubUrl: "https://github.com/timlrx/tailwind-nextjs-starter-blog", demoUrl: "https://tailwind-nextjs-starter-blog.vercel.app/", tags: ["Next.js", "MDX"] },
];

const aimlDeptProjects = [
  { sno: 1, title: "Sponge Attack ... Data Poisoning", gitLink: "Cinofix/sponge_poisoning", devResources: "Sponge attack paper and repo", aiTools: "Gemini, Claude, Fire Studio" },
  { sno: 2, title: "Explainable Data‑Driven Digital Twins ... Battery States", gitLink: "(No public code)", devResources: "XAI applied digital twin paper", aiTools: "Claude, Gemini" },
  { sno: 3, title: "Revolutionizing Agriculture: ML & DL Solutions for Crop Quality", gitLink: "(No public code)", devResources: "Agri‑DL tutorials, UNet/segmentation", aiTools: "Lovable, Gemini" },
  { sno: 4, title: "Ensemble DL Model for Vehicular Engine Health Prediction", gitLink: "(No public code)", devResources: "Predictive maintenance ML papers", aiTools: "Gemini, Cursor" },
  { sno: 5, title: "Web Attack Vulnerabilities: MITM & Session Hijacking", gitLink: "(No public code)", devResources: "OWASP MITM guides and ML anomaly detection", aiTools: "Claude, Bolt" },
  { sno: 6, title: "Criminal Evidence Management Using Blockchain", gitLink: "(No public code)", devResources: "Blockchain evidence chain frameworks", aiTools: "Gemini, Cursor" },
  { sno: 7, title: "Customer Behaviour Analysis with AI Recommendations", gitLink: "(No public code)", devResources: "Customer recommender tutorials", aiTools: "Lovable, Claude" },
  { sno: 8, title: "Fake News Detection Using Feature‑Based Optimized MSVM", gitLink: "nishitpatel01/Fake_News_Detection", devResources: "Fake news classification ML pipelines", aiTools: "Gemini, Cursor, Claude" },
  { sno: 9, title: "AI‑Based Financial Identification Based on Demography & Economics", gitLink: "(No public code)", devResources: "Credit scoring ML frameworks", aiTools: "Gemini, Claude" },
  { sno: 10, title: "Centralized Application‑Context Aware Firewall", gitLink: "(No public code)", devResources: "Context-aware firewall research", aiTools: "Claude, Bolt" },
  { sno: 11, title: "Hybrid AI for Stock Markets: Transformers & Q‑Learning", gitLink: "(No public code)", devResources: "Transformer-based forecasting + RL trading", aiTools: "Gemini, Fire Studio" },
  { sno: 12, title: "Authentication & Key Agreement Using Anonymous Identity for P2P Cloud", gitLink: "(No public code)", devResources: "ZKP and credential systems research", aiTools: "Claude, Cursor" },
  { sno: 13, title: "Paper Evaluation Using AI", gitLink: "(No public code)", devResources: "NLP similarity, summarization methods", aiTools: "Claude, GitHub Copilot" },
  { sno: 14, title: "Quantum Resistance Blockchain for Secure Health Data", gitLink: "(No public code)", devResources: "Post‑quantum blockchain literature", aiTools: "Gemini, Cursor" },
  { sno: 15, title: "Enhancing Sanskrit Isolated Word Recognition", gitLink: "(No public code)", devResources: "ASR for Sanskrit datasets", aiTools: "Lovable, Gemini" },
  { sno: 16, title: "Decentralized Examination Platform for Secure Question Papers", gitLink: "(No public code)", devResources: "Secure exam blockchain platforms", aiTools: "Claude, Cursor" },
  { sno: 17, title: "SMS Spam Detection & URL Malicious Classification", gitLink: "shrudex/sms-spam-detection", devResources: "Streamlit-based SMS spam ML", aiTools: "Claude, Gemini, Cursor" },
  { sno: 18, title: "DL-Based Spectrum Sensing for Cognitive Radio Applications", gitLink: "(No public code)", devResources: "DL classification for radio signals", aiTools: "Gemini, Fire Studio" },
  { sno: 19, title: "Multi-Modal Speech Transformer Decoders", gitLink: "(No public code)", devResources: "Audio-text multimodal transformers", aiTools: "Claude, Gemini" },
  { sno: 20, title: "Stock Market Prediction via Multi-Source Multiple Instance Learning", gitLink: "(No public code)", devResources: "MIL for time series + news embedding methods", aiTools: "Gemini, Fire Studio" },
  { sno: 21, title: "Explainable AI for Military Supply Chain Optimization Using SAR Images", gitLink: "(No public code)", devResources: "SAR imagery + XAI Grad-CAM papers", aiTools: "Claude, Cursor" },
  { sno: 22, title: "SymptotrackAI: Hybrid RAG Chatbot for Symptom Monitoring", gitLink: "(No public code)", devResources: "RAG chatbot design with medical dataset", aiTools: "Claude, Gemini, Bolt" },
  { sno: 23, title: "Telugu Text Summarization Using Extractive Method", gitLink: "(No public code)", devResources: "Telugu-BERT summarization resources", aiTools: "Gemini, Claude" },
  { sno: 24, title: "Water Scarcity Management via Centralized Knowledge-Sharing Platform", gitLink: "(No public code)", devResources: "Water forecasting, dashboard frameworks", aiTools: "Lovable, Claude" },
  { sno: 25, title: "Smart Campus Placement System Using Machine Learning", gitLink: "(No public code)", devResources: "Student placement ML tutorials", aiTools: "Gemini, Cursor" },
  { sno: 26, title: "Protein Family Classification Using Deep Learning", gitLink: "(No public code)", devResources: "Bioinformatics deep learning pipelines", aiTools: "Claude, Gemini" },
  { sno: 27, title: "AI & ML Pet Feeding System Using Image Processing", gitLink: "(No public code)", devResources: "Object detection (YOLO) and IoT embedding", aiTools: "Bolt, Fire Studio" },
  { sno: 28, title: "Detecting AI‑Generated Images with CNN & Explainable AI", gitLink: "(No public code)", devResources: "GAN detection XAI frameworks", aiTools: "Claude, Gemini" },
  { sno: 29, title: "Colorectal Cancer Detection Using Ensemble Pre‑Trained Algorithms", gitLink: "Dimnir/CancerClassification", devResources: "Colorectal histology ensemble models", aiTools: "Gemini, Claude, Cursor" },
  { sno: 30, title: "Personalized E‑Learning Course Recommendation System", gitLink: "(No public code)", devResources: "Recommendation system for e-learning tutorials", aiTools: "Gemini, Lovable" },
];

// --- DATA FOR OTHER PROJECTS TABLE ---
const otherProjectData = [
  { sno: 1, name: "Software Defect Prediction Using An Intelligent Ensemble-Based Model", link: "https://github.com/misbah-here/VESDP_Repository", resources: "https://scikit-learn.org/stable/modules/ensemble.html" },
  { sno: 2, name: "A Hierarchical Network-Based Method", link: "https://github.com/CN-UPB/hierarchical-coordination", resources: "https://arxiv.org/abs/1909.09056" },
  { sno: 3, name: "Revolutionizing Agriculture Machine and Deep Learning", link: "No repo found", resources: "https://towardsdatascience.com/agriculture-machine-learning-applications-crops-weather-78b3bf9c5f58" },
  { sno: 4, name: "An Ensemble Deep Learning Model for Vehicular Using Machine Learning", link: "https://github.com/opeajibuwa/misbehavior-detection-for-vehicular-networks-communication", resources: "https://ieeexplore.ieee.org/document/9328785" },
  { sno: 5, name: "Climate Change Impact on Agricultural Land Suitability", link: "https://github.com/makboard/ArableLandSuitability", resources: "https://www.climatechange.ai/" },
  { sno: 6, name: "Enhancing the Data Transmission Security in Cloud Using Machine Learning", link: "https://github.com/guoshangwei/secure-machine-learning", resources: "https://www.sciencedirect.com/science/article/abs/pii/S1877050921003655" },
  { sno: 7, name: "Agrigenius: The Ultimate Smart Farming App", link: "https://github.com/jayeshbhandarkar/AgriGenius", resources: "https://developer.here.com/blog/developing-a-smart-agriculture-application-using-here-apis" },
  { sno: 8, name: "Pharma: AI-Driven Drug Repurposing Platform", link: "https://github.com/TangSoftwareLab/DrugRepo", resources: "https://www.ibm.com/blogs/research/2021/06/ai-drug-discovery/" },
  { sno: 9, name: "Improving Open Source Software Security Using Fuzzing", link: "https://github.com/google/oss-fuzz", resources: "https://owasp.org/www-community/Fuzzing" },
  { sno: 10, name: "Travel Plan Itinerary Generator", link: "https://github.com/Sanjeev-Kumar78/Travel-Itinerary-Generator", resources: "https://medium.com/@sandeepswain/how-to-build-an-ai-travel-planner-app-with-openai-api-and-flutter-d46aa2b3f7a6" },
  { sno: 11, name: "News Recommendation Using GCN", link: "https://github.com/tsinghua-fib-lab/GNN-Recommender-Systems", resources: "https://towardsdatascience.com/news-recommendation-with-deep-learning-d8e562b3865d" },
  { sno: 12, name: "Hospital Management System", link: "https://gitlab.com/mohamad-liyaghi/hospital-management", resources: "https://data-flair.training/blogs/django-hospital-management-system/" },
  { sno: 13, name: "Decentralized Research Funding Platform", link: "No direct repo", resources: "https://www.coinmetro.com/learning-lab/the-emergence-of-decentralized-science-desci-platf" },
  { sno: 14, name: "Vulnerability Assessment of Web App", link: "https://github.com/DPRIYATHAM/vapt", resources: "https://owasp.org/www-project-vulnerability-assessment-tool/" },
  { sno: 15, name: "Alumni Association", link: "https://github.com/cris-ronaldo7/Alumni-Management-System", resources: "https://projectworlds.in/alumni-management-system-project-in-php/" },
  { sno: 16, name: "Comparative Analysis of Attendance via Blockchain", link: "No public repo", resources: "https://ieeexplore.ieee.org/document/9146056" },
  { sno: 17, name: "Demand Forecasting Using ML", link: "https://github.com/tushar2704/Store-Demand-Forecasting", resources: "https://towardsdatascience.com/demand-forecasting-with-machine-learning-in-python-3ef14e8ba365" },
  { sno: 18, name: "Federated Learning-Based 3D Medical Image Compression", link: "No repo", resources: "https://www.tensorflow.org/federated" },
  { sno: 19, name: "DL for House Price Prediction (Self-Attention)", link: "No direct repo", resources: "https://github.com/dreamquark-ai/tabnet" },
  { sno: 20, name: "Hybrid ML Model for Botnet Detection in IoT", link: "https://github.com/ebadre/IoT-Botnet-Detection", resources: "https://ieeexplore.ieee.org/document/9562042" },
  { sno: 21, name: "DDoS Attack Detection & Mitigation", link: "https://github.com/MahdiKarimian/DDOS-Detection", resources: "https://towardsdatascience.com/detecting-ddos-attacks-using-machine-learning-1e7281ebd2f7" },
  { sno: 22, name: "Online Vehicle Parking Reservation System", link: "https://github.com/vivek8795/Online-Vehicle-Parking-System", resources: "https://www.tutorialspoint.com/vehicle-parking-management-system-in-php" },
  { sno: 23, name: "Secure File Storage System with Encryption", link: "https://github.com/nextcloud/server", resources: "https://www.geeksforgeeks.org/secure-file-storage-using-cryptography/" },
  { sno: 24, name: "Multilingual Story Generation & Speech System", link: "https://github.com/coqui-ai/TTS", resources: "https://towardsdatascience.com/text-to-speech-with-python-64b7d43d8672" },
  { sno: 25, name: "Automated Video Generator", link: "https://github.com/Zulko/moviepy", resources: "https://towardsdatascience.com/automating-video-creation-with-python-d1783d51e9c5" },
  { sno: 26, name: "Blockchain-Based Water Management System", link: "Concept only", resources: "https://www.frontiersin.org/articles/10.3389/frwa.2021.626106/full" },
  { sno: 27, name: "Blockchain Based ZTNA System", link: "Concept only", resources: "https://www.mdpi.com/2076-3417/12/3/1429" },
  { sno: 28, name: "Vote Casting System via Aadhaar + Blockchain", link: "Concept only", resources: "https://blockchaininsight.medium.com/india-voting-blockchain-9bdbeea168f7" },
  { sno: 29, name: "Alzheimer’s Detection via Ensemble ML", link: "No repo", resources: "https://adni.loni.usc.edu/" },
  { sno: 30, name: "Business Responsibility & Sustainability Reporting (BRSR)", link: "https://github.com/apache/superset", resources: "https://www.ibm.com/products/environmental-intelligence-suite" }
];

const filterCategories = ["All", "Landing Page", "Portfolio", "E-commerce", "Dashboard", "Blog"];

// --- HELPER FUNCTION FOR AI TOOL LINKS (Unchanged) ---
const getAiToolUrl = (toolName) => {
    const sanitizedToolName = toolName.trim();
    const urls = {
        'Gemini': 'https://gemini.google.com/',
        'Claude': 'https://claude.ai/',
        'Fire Studio': 'https://aistudio.google.com/',
        'Lovable': 'https://www.lovable.ai/',
        'Cursor': 'https://cursor.sh/',
        'Bolt': 'https://www.google.com/search?q=Bolt+AI+tool',
        'GitHub Copilot': 'https://github.com/features/copilot',
    };
    return urls[sanitizedToolName] || `https://www.google.com/search?q=${encodeURIComponent(sanitizedToolName + ' AI tool')}`;
};

// --- CUSTOM FILTER PILL (Matching the Redline Theme) ---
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
    {label}
  </button>
);


const TemplatesOrange = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTemplates = activeFilter === "All"
    ? allTemplates
    : allTemplates.filter(template => template.category === activeFilter);
    
  const totalTemplates = allTemplates.length;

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
                     <span className="text-red-600">Templates</span>
                  </div>
              </div>

              {/* Right: Global Stats */}
              <div className="flex items-center gap-6">
                   <div className="hidden md:flex flex-col items-end">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Templates</span>
                      <span className="text-sm font-bold text-white font-mono">{totalTemplates}</span>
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

        <div className="max-w-[1920px] mx-auto px-6">
        
          {/* General Page Header */}
          <header className="py-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-mono font-bold tracking-tight text-red-600 uppercase mb-2">
                  DEVELOPMENT_RESOURCE_MATRIX
              </h1>
              <p className="text-sm font-mono text-neutral-500 max-w-3xl mx-auto">
                  A COLLECTION OF PROJECT PROTOCOLS AND TEMPLATES TO ACCELERATE DEVELOPMENT.
              </p>
          </header>

          {/* Section: AIML Dept Projects (Themed Table) */}
          <section className="my-16">
              <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-3">// AIML_DEPT_PROJECTS_ARCHIVE</h2>
              <p className="text-sm font-mono text-red-400 mb-8 max-w-4xl mx-auto">
                  PROTOCOL_ADVISORY: DATA GATHERED FROM EXTERNAL ACADEMIC SOURCES. VERIFY INTEGRITY.
              </p>
              
              <div className="overflow-x-auto rounded-sm border border-white/10 bg-black/50">
                  <table className="min-w-full text-xs font-mono text-left text-neutral-400">
                      <thead className="text-[10px] text-red-400 uppercase bg-neutral-900/50 border-b border-white/10">
                          <tr>
                              <th scope="col" className="px-6 py-3 w-16">S.NO</th>
                              <th scope="col" className="px-6 py-3 w-64">PROJECT_TITLE</th>
                              <th scope="col" className="px-6 py-3 w-40">GIT_LINK</th>
                              <th scope="col" className="px-6 py-3">DEV_RESOURCES</th>
                              <th scope="col" className="px-6 py-3">AI_TOOLS</th>
                          </tr>
                      </thead>
                      <tbody>
                          {aimlDeptProjects.map((project, index) => (
                              <tr key={project.sno} className={clsx("border-b border-white/5", index % 2 === 0 ? 'bg-black/50' : 'bg-neutral-900/50 hover:bg-neutral-900')}>
                                  <th scope="row" className="px-6 py-4 font-bold text-white whitespace-nowrap">{project.sno.toString().padStart(2, '0')}</th>
                                  <td className="px-6 py-4 text-neutral-300">{project.title.toUpperCase().replace(/[\s\W]+/g, '_')}</td>
                                  <td className="px-6 py-4">
                                      {project.gitLink.includes('/') ? (
                                          <a href={`https://github.com/${project.gitLink}`} target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-white flex items-center gap-1">
                                              CODE_ACCESS <ArrowUpRight className='w-3 h-3' />
                                          </a>
                                      ) : (
                                          <span className="text-neutral-500">{project.gitLink.toUpperCase()}</span>
                                      )}
                                  </td>
                                  <td className="px-6 py-4">
                                      <a href={`https://www.google.com/search?q=${encodeURIComponent(project.devResources)}`} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white flex items-center gap-1">
                                          SEARCH_RESOURCES <ExternalLink className='w-3 h-3' />
                                      </a>
                                  </td>
                                  <td className="px-6 py-4">
                                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                                          {project.aiTools.split(',').map((tool) => (
                                              <span key={tool.trim()} className="text-[9px] text-red-500 uppercase">{tool.trim()}</span>
                                          ))}
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </section>

          {/* Section: Other Projects (Themed Table) */}
          <section className="my-16">
              <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-3">// MISC_PROJECT_PROTOCOLS</h2>
              <div className="overflow-x-auto rounded-sm border border-white/10 bg-black/50">
                  <table className="min-w-full text-xs font-mono text-left text-neutral-400">
                      <thead className="text-[10px] text-red-400 uppercase bg-neutral-900/50 border-b border-white/10">
                          <tr>
                              <th scope="col" className="px-6 py-3 w-16">S.NO</th>
                              <th scope="col" className="px-6 py-3 w-64">PROJECT_TITLE</th>
                              <th scope="col" className="px-6 py-3">PROJECT_LINK</th>
                              <th scope="col" className="px-6 py-3">DEV_RESOURCES</th>
                          </tr>
                      </thead>
                      <tbody>
                          {otherProjectData.map((project, index) => (
                              <tr key={project.sno} className={clsx("border-b border-white/5", index % 2 === 0 ? 'bg-black/50' : 'bg-neutral-900/50 hover:bg-neutral-900')}>
                                  <th scope="row" className="px-6 py-4 font-bold text-white whitespace-nowrap">{project.sno.toString().padStart(2, '0')}</th>
                                  <td className="px-6 py-4 text-neutral-300">{project.name.toUpperCase().replace(/[\s\W]+/g, '_')}</td>
                                  <td className="px-6 py-4">
                                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-white flex items-center gap-1">
                                          CODE_ACCESS <ArrowUpRight className='w-3 h-3' />
                                      </a>
                                  </td>
                                  <td className="px-6 py-4">
                                      <a href={project.resources} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white flex items-center gap-1">
                                          VIEW_RESOURCES <ExternalLink className='w-3 h-3' />
                                      </a>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </section>

          {/* Section: Template Vault */}
          <section className="mt-20 py-16 border-t border-white/10">
              <div className="text-center">
                  <h2 className="text-3xl font-mono font-bold text-white uppercase mb-4">TEMPLATE_VAULT_ACCESS</h2>
                  <p className="text-sm font-mono text-neutral-500 max-w-2xl mx-auto">
                      CURATED COLLECTION OF OPEN-SOURCE CODEBASE TEMPLATES.
                  </p>
              </div>

              {/* Filter Controls (Themed Pills) */}
              <div className="my-12 flex flex-wrap justify-center gap-3">
                  {filterCategories.map(category => (
                      <FilterPill
                          key={category}
                          label={category.toUpperCase().replace(/\s/g, '_')}
                          active={activeFilter === category}
                          onClick={() => setActiveFilter(category)}
                      />
                  ))}
              </div>

              {/* Templates Grid (Themed Cards) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                  <div key={template.id} className="group relative flex flex-col rounded-sm overflow-hidden border border-white/10 bg-black/50 transition-all duration-300 hover:shadow-2xl hover:border-red-600/50">
                      
                      {/* Hover Holographic Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                      
                      <div className="relative h-40 w-full overflow-hidden">
                          <img 
                            src={template.image} 
                            alt={`${template.title} screenshot`}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.05] filter grayscale group-hover:grayscale-0"
                          />
                          {/* Image Overlay/CTA */}
                          <div className="absolute inset-0 bg-black/70 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <a href={template.demoUrl} target="_blank" rel="noopener noreferrer">
                                  <Button className="bg-red-600 text-white hover:bg-red-700 rounded-sm font-mono text-xs uppercase">
                                      <Eye className="w-3 h-3 mr-2" /> LIVE_DEMO
                                  </Button>
                              </a>
                              <a href={template.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Button variant="outline" className="bg-neutral-800/50 text-white border-white/30 hover:bg-neutral-700 rounded-sm font-mono text-xs uppercase">
                                      <Github className="w-3 h-3 mr-2" /> CODE_SOURCE
                                  </Button>
                              </a>
                          </div>
                          {/* Top Tag */}
                          <span className="absolute top-2 right-2 text-[10px] font-mono uppercase px-2 py-0.5 border border-red-600/50 text-red-400 bg-red-900/20">{template.category.toUpperCase().replace(/\s/g, '_')}</span>
                      </div>
                      
                      <div className="p-4 flex flex-col flex-grow relative z-10">
                          <div className="flex-grow">
                              <h3 className="text-lg font-bold text-white font-mono mb-2 group-hover:text-red-400 transition-colors">{template.title}</h3>
                              <p className="text-neutral-400 font-mono text-xs mb-4 border-l-2 border-white/10 pl-2 line-clamp-3">{template.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-white/10">
                            <span className="text-[10px] font-mono uppercase text-neutral-500">AUTHOR: {template.author}</span>
                            <div className='flex gap-2 ml-auto'>
                                {template.tags.map((tag) => (
                                    <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-neutral-700/50 text-neutral-500 bg-neutral-900">
                                      {tag}
                                    </span>
                                ))}
                            </div>
                          </div>
                      </div>
                      {/* Corner Decors */}
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-red-600 transition-colors" />
                      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-red-600 transition-colors" />
                  </div>
                ))}
              </div>
          </section>

          {/* Call to Action (Themed) */}
          <div className="mt-20 py-10 text-center border-t border-white/10">
              <h2 className="text-3xl font-mono font-bold text-red-400 uppercase mb-4">CONTRIBUTION_PROTOCOL_INIT</h2>
              <p className="text-sm font-mono text-neutral-500 mb-8 max-w-xl mx-auto">
                  THIS RESOURCE HUB IS COMMUNITY-DRIVEN. SUBMIT YOUR OPEN-SOURCE PROTOCOLS FOR INTEGRATION.
              </p>
              <a href="https://github.com/rovonwebx/dev-haven-resources-center/issues/new" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-widest">
                      <Github className="w-4 h-4 mr-2" />
                      SUBMIT_PROTOCOL_ON_GITHUB
                  </Button>
              </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TemplatesOrange;