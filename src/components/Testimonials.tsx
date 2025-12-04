import { useState, useEffect } from "react";
import { Star, Quote, ArrowRight, ArrowLeft, Activity, Radio, MapPin, Fingerprint, Wifi, Disc } from "lucide-react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      id: "SIG_ALPHA",
      name: "Sarah Chen",
      role: "CTO // TechCorp",
      location: "San Francisco, CA",
      rating: 5,
      text: "Redline transformed our entire tech infrastructure. Their AI solutions reduced operational costs by 40% and improved response times dramatically.",
      metric: "40% EFFICIENCY"
    },
    {
      id: "SIG_BRAVO",
      name: "Michael Rodriguez",
      role: "Founder // ScaleUp",
      location: "Austin, TX",
      rating: 5,
      text: "Working with Redline was a game-changer. They built our mobile app in record time without compromising on quality. The architecture scales effortlessly.",
      metric: "100% SCALABILITY"
    },
    {
      id: "SIG_CHARLIE",
      name: "Emily Watson",
      role: "VP Eng // DataFlow",
      location: "London, UK",
      rating: 5,
      text: "Redline's team doesn't just code—they architect solutions. Our web platform handles millions of requests daily with zero downtime.",
      metric: "99.9% UPTIME"
    },
    {
      id: "SIG_DELTA",
      name: "David Kim",
      role: "CEO // CloudSync",
      location: "Seoul, KR",
      rating: 5,
      text: "The best technology investment we've made. Redline's consulting helped us modernize our legacy systems and cut our infrastructure costs in half.",
      metric: "50% SAVINGS"
    }
  ];

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  // Random bars for the visualizer
  const bars = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));

  return (
    <section className="bg-background border-b border-border/50 relative overflow-hidden select-none">
      
      {/* Background: Radar Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto border-x border-white/5 relative z-10">
        <div className="grid lg:grid-cols-12 min-h-[700px]">
          
          {/* LEFT PANEL: Signal Controls */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border/50 bg-background/50 backdrop-blur-sm p-8 flex flex-col justify-between">
            
            <div>
              <div className="flex items-center gap-2 text-red-600 mb-8 font-mono text-xs tracking-widest">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>INTERCEPTING_SIGNAL...</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-2">
                Client <br/> Intel.
              </h2>
              <div className="h-1 w-20 bg-red-600 mb-6" />
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-12">
                Real-time feedback captured from our global partner network. Decrypted for public viewing.
              </p>
            </div>

            {/* "Hardware" Controls */}
            <div className="space-y-6">
               <div className="bg-black border border-white/10 p-4 rounded-sm">
                  <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-2">
                     <span>FREQUENCY</span>
                     <span>{activeIndex + 1} / {testimonials.length}</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-1 bg-white/10 overflow-hidden">
                     <div 
                        className="h-full bg-red-600 transition-all duration-500" 
                        style={{ width: `${((activeIndex + 1) / testimonials.length) * 100}%` }}
                     />
                  </div>
               </div>

               <div className="flex gap-4">
                  <button 
                    onClick={handlePrev}
                    className="flex-1 h-14 border border-border bg-card hover:bg-red-600 hover:text-white hover:border-red-600 transition-all flex items-center justify-center group"
                  >
                     <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="flex-1 h-14 border border-border bg-card hover:bg-red-600 hover:text-white hover:border-red-600 transition-all flex items-center justify-center group"
                  >
                     <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>

          </div>

          {/* RIGHT PANEL: The Monitor Screen */}
          <div className="lg:col-span-8 relative bg-black/20 p-8 lg:p-20 flex flex-col justify-center overflow-hidden">
            
            {/* Corner Markers */}
            <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-red-600" />
            <div className="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-red-600" />
            <div className="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-red-600" />
            <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-red-600" />

            {/* Content Container */}
            <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
               
               {/* Metadata Header */}
               <div className="flex flex-wrap gap-6 mb-12 font-mono text-xs text-muted-foreground border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                     <Fingerprint className="w-4 h-4 text-red-600" />
                     ID: {testimonials[activeIndex].id}
                  </div>
                  <div className="flex items-center gap-2">
                     <MapPin className="w-4 h-4 text-red-600" />
                     LOC: {testimonials[activeIndex].location}
                  </div>
                  <div className="flex items-center gap-2 ml-auto">
                     <Wifi className="w-4 h-4 text-green-500" />
                     SIGNAL: 100%
                  </div>
               </div>

               {/* The Quote */}
               <div className="mb-12 relative">
                  <Quote className="absolute -top-8 -left-8 w-16 h-16 text-white/5 rotate-180" />
                  <h3 className="text-2xl md:text-4xl font-medium leading-tight text-foreground indent-8">
                     "{testimonials[activeIndex].text}"
                  </h3>
               </div>

               {/* The Source & Visualizer */}
               <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                  
                  {/* Author Profile */}
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-red-600 flex items-center justify-center font-bold text-xl text-white rounded-none">
                        {testimonials[activeIndex].name.charAt(0)}
                     </div>
                     <div>
                        <div className="text-xl font-bold text-white">{testimonials[activeIndex].name}</div>
                        <div className="text-sm font-mono text-red-500 uppercase">{testimonials[activeIndex].role}</div>
                     </div>
                  </div>

                  {/* Audio Visualizer Animation */}
                  <div className="flex items-end gap-1 h-12">
                     {bars.map((height, i) => (
                        <div 
                           key={i} 
                           className="w-1 bg-red-600/50 animate-pulse"
                           style={{ 
                              height: `${height}%`,
                              animationDuration: `${Math.random() * 1000 + 500}ms`
                           }} 
                        />
                     ))}
                  </div>

               </div>

               {/* Performance Badge */}
               <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden xl:block">
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-px h-12 bg-white/10" />
                     <div className="vertical-text font-mono text-xs text-muted-foreground uppercase tracking-widest rotate-180" style={{ writingMode: 'vertical-rl' }}>
                        IMPACT: {testimonials[activeIndex].metric}
                     </div>
                     <div className="w-px h-12 bg-white/10" />
                  </div>
               </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;