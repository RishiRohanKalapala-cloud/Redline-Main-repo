import Footer from "@/components/Footer";
import { resources } from "./Tools";
import { useParams, Link } from "react-router-dom";
import { Home, ChevronRight, Database, ArrowLeft, Server } from "lucide-react";

const ToolDetail = () => {
  const { id } = useParams<{ id: string }>();
  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
        <h1 className="text-3xl font-bold tracking-tight uppercase">Resource Not Found</h1>
        <p className="text-neutral-400 text-sm font-mono">
          The requested resource ID <span className="text-red-500">{id}</span> does not exist.
        </p>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 text-red-500 text-xs font-mono uppercase tracking-widest hover:bg-red-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tools
        </Link>
      </div>
    );
  }

  const Icon = resource.icon;

  return (
    <div className="min-h-screen bg-black text-neutral-200 flex flex-col">
      {/* Header / Breadcrumb */}
      <nav className="sticky top-0 z-40 w-full bg-black/80 backdrop-blur-md border-b border-white/10 h-14 flex items-center px-6 justify-between">
        <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-500">
          <Link to="/" className="flex items-center gap-2 group hover:text-white transition-colors cursor-pointer">
            <Home className="w-3.5 h-3.5 group-hover:text-red-600 transition-colors" />
            <span className="group-hover:underline underline-offset-4 decoration-red-600">HOME</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-red-600" />
          <Link
            to="/tools"
            className="flex items-center gap-1 group hover:text-white transition-colors cursor-pointer"
          >
            <span>TOOLS</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-red-600" />
          <span className="text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">
            {resource.id}
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 py-16 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[1.5fr,1fr] gap-12">
          {/* Left: Detail Card */}
          <section className="bg-[#050505] border border-white/10 p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-red-900/10 blur-3xl pointer-events-none" />
            <div className="flex items-center gap-3 mb-6 font-mono text-[10px] text-red-500 tracking-[0.2em] uppercase">
              <Server className="w-4 h-4" />
              <span>Resource_Profile</span>
            </div>

            <div className="flex items-start justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-neutral-900 border border-white/20 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-red-500" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
                    {resource.title}
                  </h1>
                  <p className="text-xs font-mono text-red-500 tracking-widest uppercase mt-1">
                    ID :: {resource.id}
                  </p>
                </div>
              </div>

              <div className="text-right text-xs font-mono">
                <div className="text-neutral-500 uppercase tracking-widest mb-1">TYPE</div>
                <div className="inline-flex items-center gap-2 px-2 py-1 border border-white/20 bg-white/5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span className="text-[10px] uppercase tracking-widest">{resource.type}</span>
                </div>
              </div>
            </div>

            <p className="text-sm md:text-base text-neutral-400 font-mono leading-relaxed border-l border-red-600 pl-4 mb-8">
              {resource.desc}
            </p>

            <div className="grid sm:grid-cols-3 gap-6 text-xs font-mono">
              <div>
                <div className="text-neutral-500 uppercase tracking-widest mb-1">Size</div>
                <div className="text-white text-sm flex items-center gap-2">
                  <Database className="w-3 h-3 text-red-500" />
                  {resource.size}
                </div>
              </div>
              <div>
                <div className="text-neutral-500 uppercase tracking-widest mb-1">Access</div>
                <div className="text-white text-sm flex items-center gap-2">
                  <Lock className="w-3 h-3 text-red-500" />
                  ROLE_BASED
                </div>
              </div>
              <div>
                <div className="text-neutral-500 uppercase tracking-widest mb-1">Last Sync</div>
                <div className="text-white text-sm flex items-center gap-2">
                  <Clock className="w-3 h-3 text-red-500" />
                  &lt; 5 min
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 text-red-500 text-xs font-mono uppercase tracking-widest hover:bg-red-600 hover:text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Index
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-mono uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors border border-white/10"
              >
                <Command className="w-4 h-4" />
                Simulate Access
              </button>
            </div>
          </section>

          {/* Right: Meta / Notes */}
          <aside className="space-y-6">
            <div className="bg-[#050505] border border-white/10 p-6">
              <h2 className="text-xs font-mono text-red-500 tracking-[0.2em] uppercase mb-3">
                Meta_Channels
              </h2>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li>&gt; Mirror Node: EU-CENTRAL-1</li>
                <li>&gt; Replication: 3x Synchronous</li>
                <li>&gt; Backup Window: 02:00–03:00 UTC</li>
                <li>&gt; Integrity Checks: Enabled</li>
              </ul>
            </div>
            <div className="bg-[#050505] border border-white/10 p-6">
              <h2 className="text-xs font-mono text-red-500 tracking-[0.2em] uppercase mb-3">
                Usage_Notes
              </h2>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed">
                This resource is part of the centralized engineering knowledge system. Use it as a reference,
                not a single source of truth—always validate against live systems and documentation.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ToolDetail;


