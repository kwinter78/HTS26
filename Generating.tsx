import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  FolderSearch, 
  History, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  HelpCircle, 
  Share2, 
  Zap, 
  CheckCircle2, 
  Loader2,
  Target,
  ShieldCheck,
  Globe,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';

const SkyWatchGenerating = () => {
  const [progress, setProgress] = useState(64);

  // Simulated progress for demo purposes
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) return 100;
        const diff = Math.random() * 5;
        return Math.min(oldProgress + diff, 100);
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen bg-[#f7f9ff] font-sans text-[#212B35]">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#212B35] text-white flex flex-col h-full shadow-xl">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#21acf2] rounded flex items-center justify-center">
            <Zap size={18} className="text-white fill-current" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight uppercase">SkyWatch</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">AI Assistant</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <NavItem icon={<BarChart3 size={20} />} label="Analysis" />
          <NavItem icon={<FolderSearch size={20} />} label="Assets" />
          <NavItem icon={<History size={20} />} label="History" />
        </nav>

        <div className="px-4 pb-6 space-y-4">
          <button className="w-full bg-[#21acf2] hover:bg-[#007ab8] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95">
            <Plus size={18} />
            New Campaign
          </button>
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#21acf2]" size={16} />
              <input 
                type="text" 
                placeholder="Search signals..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-[#21acf2] transition-all outline-none"
              />
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
              <span className="text-[#212B35] border-b-2 border-[#21acf2] pb-5 translate-y-2.5">Project Alpha</span>
              <span className="hover:text-[#21acf2] cursor-pointer">Q4 Strategy</span>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-[#21acf2] transition-colors"><Bell size={20} /></button>
            <button className="p-2 text-slate-500 hover:text-[#21acf2] transition-colors"><HelpCircle size={20} /></button>
            <button className="text-sm font-bold text-[#007ab8] hover:text-[#21acf2] px-3 py-1 transition-colors">Share</button>
            <button className="bg-[#212B35] text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-black transition-all">Deploy</button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        {/* Workspace Grid */}
        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-12 gap-8">
          
          {/* Left Column: Progress & Core Synthesis */}
          <div className="col-span-8 space-y-8">
            <header>
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-2">Marketing Workbench</p>
              <h2 className="text-5xl font-black text-[#212B35] tracking-tight mb-2">Signal to Story Synthesis</h2>
              <p className="text-slate-500 text-lg">Transforming Q4 telemetry into strategic narratives for Project Alpha.</p>
            </header>

            <div className="grid grid-cols-12 gap-8">
              {/* Processing Pipeline Status */}
              <div className="col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col gap-6">
                <h3 className="text-[10px] uppercase font-black tracking-widest text-slate-400">Processing Pipeline</h3>
                <div className="space-y-6">
                  <PipelineItem status="done" label="Data Ingestion" sublabel="1.2M points analyzed" />
                  <PipelineItem status="done" label="Validation" sublabel="Integrity verified" />
                  <PipelineItem status="active" label="Synthesis" sublabel="Extracting narratives..." />
                  <PipelineItem status="pending" label="Final Delivery" sublabel="Queueing..." />
                </div>
                
                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-4">Signal Metrics</h4>
                  <div className="space-y-4">
                    <MetricBar label="Fidelity" value="98.2%" width="w-[98%]" />
                    <MetricBar label="Density" value="4.1σ" width="w-3/4" />
                  </div>
                </div>
              </div>

              {/* Main Narrative Engine View */}
              <div className="col-span-8 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#21acf2] animate-pulse"></div>
                      <h3 className="text-[10px] uppercase font-black tracking-widest text-[#212B35]">AI Narrative Engine</h3>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-white rounded-md transition-colors"><History size={14} className="text-slate-400" /></button>
                      <button className="p-1.5 hover:bg-white rounded-md transition-colors"><Settings size={14} className="text-slate-400" /></button>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 space-y-8">
                    <div className="flex gap-6">
                      <div className="w-0.5 bg-slate-100 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#21acf2]"></div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-2xl font-black text-[#212B35] tracking-tight">Consumer Shift: The Privacy Paradox</h4>
                        <p className="text-slate-600 leading-relaxed">Cross-referencing telemetry from Q3 with real-time sentiment clusters indicates a 22% divergence in stated versus actual privacy behaviors among target demographic Alpha.</p>
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-blue-50 text-[#21acf2] text-[10px] font-bold uppercase tracking-wider rounded-full border border-blue-100">Sentiment</span>
                          <span className="px-3 py-1 bg-blue-50 text-[#21acf2] text-[10px] font-bold uppercase tracking-wider rounded-full border border-blue-100">Trends</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Skeleton loading area for real-time text */}
                    <div className="flex gap-6 opacity-20">
                      <div className="w-0.5 bg-slate-100 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-300"></div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#212B35] text-white flex justify-between items-center px-6">
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
                      <Loader2 size={14} className="animate-spin text-[#21acf2]" />
                      <span>Generating Insight Core...</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#21acf2]"></div>
                        <span className="text-[9px] opacity-60">AGENT_MERCURY_UP</span>
                      </div>
                      <div className="text-[9px] opacity-40">LATENCY: 12ms</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Entities & Real-time Log */}
          <div className="col-span-4 space-y-8">
            {/* Global Progress Header */}
            <div className="bg-[#212B35] text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#21acf2]/10 blur-3xl rounded-full"></div>
               <div className="relative z-10 flex flex-col gap-6">
                 <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="text-[10px] uppercase font-black tracking-widest text-[#21acf2]">Current Progress</h3>
                      <p className="text-4xl font-black tracking-tighter">{Math.round(progress)}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] uppercase font-bold opacity-40 mb-1">Batch_ID: 882-QX</p>
                      <p className="text-[10px] font-bold">AI Synthesis active</p>
                    </div>
                 </div>
                 <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#21acf2] transition-all duration-500 ease-out" 
                      style={{ width: `${progress}%` }}
                    ></div>
                 </div>
               </div>
            </div>

            {/* Entities Panel */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h3 className="text-[10px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-2">
                <Target size={14} />
                Detected Entities
              </h3>
              <div className="space-y-3">
                <EntityItem icon={<Globe size={16} />} label="Target Alpha" match="88%" />
                <EntityItem icon={<ShieldCheck size={16} />} label="Zero-Trust" match="64%" />
              </div>
            </div>

            {/* Live Draft Insight */}
            <div className="bg-[#212B35] text-white rounded-2xl p-8 shadow-xl space-y-6 relative overflow-hidden group">
               <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #21acf2 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
               <h3 className="text-[10px] uppercase font-black tracking-widest text-[#21acf2] relative z-10">Live Draft Insight</h3>
               <p className="italic text-lg font-medium leading-relaxed opacity-90 relative z-10 tracking-tight">
                 "The primary narrative driver for Q4 will not be price, but technical trust. Consumers are migrating toward 'Invisible Security' frameworks."
               </p>
               <div className="flex justify-between items-center relative z-10 pt-4 border-t border-white/10">
                 <div className="flex items-center gap-2">
                   <div className="p-1.5 bg-[#21acf2] rounded text-[#212B35]"><Zap size={12} className="fill-current" /></div>
                   <div className="p-1.5 bg-white/10 rounded text-white/40"><History size={12} /></div>
                 </div>
                 <div className="text-[9px] uppercase font-bold opacity-40">Conf: 0.92</div>
               </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-[#21acf2] text-white shadow-lg shadow-[#21acf2]/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
    {icon}
    <span className="font-bold text-sm tracking-tight">{label}</span>
  </div>
);

const PipelineItem = ({ status, label, sublabel }) => {
  const isDone = status === 'done';
  const isActive = status === 'active';
  
  return (
    <div className={`flex gap-4 items-start ${!isDone && !isActive ? 'opacity-40' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${
        isDone ? 'bg-[#21acf2] border-[#21acf2] text-white' : 
        isActive ? 'bg-white border-[#21acf2] text-[#21acf2] shadow-sm shadow-[#21acf2]/20' : 
        'bg-slate-50 border-slate-200 text-slate-400'
      }`}>
        {isDone ? <CheckCircle2 size={16} /> : isActive ? <Loader2 size={16} className="animate-spin" /> : <ChevronRight size={16} />}
      </div>
      <div className="space-y-0.5">
        <h4 className="text-sm font-black text-[#212B35] leading-none">{label}</h4>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{sublabel}</p>
      </div>
    </div>
  );
};

const MetricBar = ({ label, value, width }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-black tracking-widest uppercase">
      <span className="text-slate-400">{label}</span>
      <span className="text-[#212B35]">{value}</span>
    </div>
    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full bg-[#21acf2] ${width} rounded-full`}></div>
    </div>
  </div>
);

const EntityItem = ({ icon, label, match }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#21acf2]/30 transition-all cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="p-2 bg-white rounded-lg text-[#212B35] group-hover:text-[#21acf2] transition-colors shadow-sm">
        {icon}
      </div>
      <span className="text-sm font-black text-[#212B35] tracking-tight">{label}</span>
    </div>
    <div className="text-right">
      <p className="text-[10px] font-black text-[#21acf2]">{match}</p>
      <p className="text-[8px] uppercase font-bold text-slate-400">Match</p>
    </div>
  </div>
);

export default SkyWatchGenerating;