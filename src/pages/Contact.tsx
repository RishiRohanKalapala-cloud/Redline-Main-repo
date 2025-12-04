import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Terminal, 
  Clock, 
  MessageSquare, 
  Globe,
  Radio,
  Wifi,
  Activity,
  Satellite
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-red-900 selection:text-white">
      <Navbar />
      
      {/* 1. FULL WIDTH HERO SECTION */}
      <section className="relative w-full min-h-[85vh] flex flex-col justify-end pb-20 bg-background border-b border-border/50 overflow-hidden pt-32">
        
        {/* Background: Full Bleed Abstract Data Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        
        {/* Cinematic Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background pointer-events-none" />
        
        {/* Massive Background Text watermark (Full Width) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
           <span className="text-[20vw] font-bold leading-none text-foreground/5 tracking-tighter uppercase whitespace-nowrap">
             SIGNAL
           </span>
        </div>

        {/* Content Container (Centered) */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          
          {/* Top Meta Data Bar */}
          <div className="flex justify-between items-end border-b border-red-600 mb-12 pb-4">
             <div className="flex flex-col">
                <span className="font-mono text-xs text-red-600 mb-1"> // SECURE_UPLINK</span>
                <span className="font-bold text-sm tracking-widest uppercase">Redline Communications</span>
             </div>
             <div className="hidden md:flex gap-8 text-right font-mono text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                   <Satellite className="w-3 h-3 text-red-600" /> SAT_LINK: ACTIVE
                </div>
                <div className="flex items-center gap-2">
                   <Wifi className="w-3 h-3 text-green-500 animate-pulse" /> SIGNAL: 100%
                </div>
             </div>
          </div>

          {/* Main Typographic Headline */}
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div className="relative">
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] uppercase">
                Establish <br />
                <span className="outline-text text-transparent bg-clip-text bg-gradient-to-b from-transparent to-transparent stroke-foreground" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>
                  Connection
                </span>
                <span className="text-red-600">.</span>
              </h1>
            </div>
            
            {/* Abstract Radar Visual */}
            <div className="flex flex-col justify-end items-start lg:items-end pb-4">
               <div className="relative w-32 h-32 md:w-48 md:h-48 border border-red-600/30 rounded-full flex items-center justify-center overflow-hidden bg-red-950/10">
                  <div className="absolute inset-0 border border-red-600/10 rounded-full scale-50" />
                  <div className="absolute inset-0 border border-red-600/10 rounded-full scale-75" />
                  {/* Radar Line */}
                  <div className="absolute top-1/2 left-1/2 w-[50%] h-[2px] bg-red-600 origin-left animate-[spin_4s_linear_infinite]" />
                  <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(220,38,38,0.2)_60deg,transparent_60deg)] origin-top-left -translate-y-1/2 -translate-x-1/2 animate-[spin_4s_linear_infinite] rounded-full opacity-50" />
               </div>
               <div className="font-mono text-xs text-red-600 mt-4 tracking-widest uppercase flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
                  Scanner Active
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FULL WIDTH GRID SECTION */}
      <section className="relative w-full">
        <div className="grid lg:grid-cols-2 min-h-screen">
            
            {/* LEFT COLUMN: Contact Details (Dark/Information) */}
            <div className="p-8 lg:p-24 border-r border-border/50 bg-background relative flex flex-col justify-center">
              
              <div className="max-w-xl mx-auto lg:mx-0 w-full">
                <div className="mb-12">
                   <div className="text-xs font-mono text-red-600 mb-2">// DIRECT_ACCESS_NODES</div>
                   <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">Transmission<br/>Lines</h2>
                </div>
                
                <p className="text-xl text-muted-foreground mb-16 leading-relaxed font-light">
                  We are ready to engineer your vision. Utilize the direct channels below for immediate high-priority inquiries or secure project initiation.
                </p>

                {/* Technical Contact List */}
                <div className="space-y-0 border-t border-border/50">
                  {[
                    { icon: Mail, label: "INQUIRIES", value: "hello@redline.co", sub: "PGP Key Available" },
                    { icon: Phone, label: "EMERGENCY", value: "+1 (555) 012-3456", sub: "24/7 Support Line" },
                    { icon: MapPin, label: "HQ_COORD", value: "Hyderabad, India", sub: "Silicon Valley Hub" },
                    { icon: Clock, label: "OPS_HOURS", value: "09:00 - 18:00 IST", sub: "Mon - Fri" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-6 py-8 border-b border-border/50 group hover:bg-muted/20 transition-colors px-4 -mx-4">
                      <div className="mt-1 p-2 border border-border bg-background group-hover:border-red-600 group-hover:text-red-600 transition-colors">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-red-600 mb-1">{item.label}</div>
                        <div className="text-xl font-bold text-foreground">{item.value}</div>
                        <div className="text-xs text-muted-foreground font-mono mt-1 opacity-60">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Global Map Abstract */}
                <div className="mt-16 p-8 bg-red-600/5 border border-red-600/20 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-shimmer pointer-events-none" />
                  <div className="flex gap-4 relative z-10">
                    <Globe className="w-8 h-8 text-red-600 flex-shrink-0 animate-pulse" />
                    <div>
                      <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">Global Operations</h4>
                      <p className="text-sm text-muted-foreground">Accepting projects from US, EU, and APAC regions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: The Intake Form (Interactive Terminal) */}
            <div className="bg-card/20 relative border-b border-border/50 lg:border-b-0">
              {/* Background Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

              <div className="h-full flex flex-col justify-center p-8 lg:p-24 relative z-10">
                <div className="max-w-xl mx-auto lg:mx-0 w-full">
                  
                  <div className="mb-10 flex items-center gap-3 text-muted-foreground border-b border-border/50 pb-4">
                    <Terminal className="w-5 h-5 text-red-600" />
                    <span className="font-mono text-sm">/run intake_protocol.exe</span>
                    <span className="ml-auto flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  </div>

                  {submitted ? (
                    <div className="bg-background border border-green-500/30 p-12 text-center animate-fade-in relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
                      <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                        <Radio className="w-12 h-12 text-green-500" />
                      </div>
                      <h3 className="text-3xl font-bold text-foreground mb-4">Transmission Received</h3>
                      <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
                        Your project brief has been logged in our system (ID: #XJ-99). A technical lead will review the specifications and establish contact within 24 hours.
                      </p>
                      <Button 
                        onClick={() => setSubmitted(false)}
                        variant="outline"
                        className="h-14 px-8 border-green-500/50 text-green-500 hover:bg-green-500/10 hover:text-green-400 uppercase tracking-widest text-sm font-bold"
                      >
                        Send Another Packet
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-10">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2 group">
                          <Label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-focus-within:text-red-600 transition-colors">Identity // Name</Label>
                          <Input
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="h-16 bg-background border-border focus:border-red-600 rounded-none text-xl px-6 transition-all focus:ring-0"
                            placeholder="John Doe"
                          />
                        </div>
                        
                        <div className="space-y-2 group">
                          <Label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-focus-within:text-red-600 transition-colors">Contact // Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="h-16 bg-background border-border focus:border-red-600 rounded-none text-xl px-6 transition-all focus:ring-0"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 group">
                        <Label htmlFor="company" className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-focus-within:text-red-600 transition-colors">Entity // Company</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="h-16 bg-background border-border focus:border-red-600 rounded-none text-xl px-6 transition-all focus:ring-0"
                          placeholder="Company Ltd."
                        />
                      </div>

                      <div className="space-y-2 group">
                        <Label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-focus-within:text-red-600 transition-colors">Parameters // Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          className="min-h-[240px] bg-background border-border focus:border-red-600 rounded-none text-xl p-6 resize-none transition-all focus:ring-0"
                          placeholder="Describe your project architecture, timeline, and goals..."
                        />
                      </div>

                      <div className="pt-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full h-20 bg-red-600 hover:bg-red-700 text-white rounded-none text-xl font-bold tracking-wider uppercase transition-all hover:scale-[1.01] relative overflow-hidden group shadow-lg shadow-red-900/20"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-3">
                              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Encrypting & Transmitting...
                            </span>
                          ) : (
                            <span className="flex items-center gap-3 relative z-10">
                              Initialize Project
                              <Send className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </span>
                          )}
                          {/* Button Scanline Effect */}
                          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
                        </Button>
                        
                        <div className="flex justify-between mt-6 px-1">
                           <p className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
                             <Activity className="w-3 h-3 text-green-500" /> CONNECTION: SECURE (SSL/TLS)
                           </p>
                           <p className="text-[10px] text-muted-foreground font-mono">
                             // DATA: ENCRYPTED
                           </p>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;