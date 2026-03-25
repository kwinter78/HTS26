import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  ChevronDown, 
  Zap, 
  Globe, 
  Target, 
  LineChart,
  Plus,
  LayoutDashboard,
  BarChart3,
  FolderSearch,
  History,
  Settings
} from 'lucide-react';

const SkyWatchDashboard = ({ onStartSynthesis }) => {
  const [formData, setFormData] = useState({
    signal: '',
    industry: 'FinTech / Web3',
    cohort: '',
    objective: 'Market Dominance / Rebranding'
  });

  const handleStart = () => {
    if (formData.signal && formData.cohort) {
      onStartSynthesis(formData);
    } else {
      alert('Please fill in the signal and target cohort to begin.');
    }
  };

  return (
    <div className="flex h-screen bg-[#f7f9ff] font-sans text-[#212B35]">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
              <span className="text-[#212B35]">Marketing Workbench</span>
              <span className="text-[#21acf2] border-b-2 border-[#21acf2] pb-5 translate-y-2.5">Project Alpha</span>
              <span className="hover:text-[#21acf2] cursor-pointer">Q4 Strategy</span>
            </nav>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#21acf2]" size={16} />
              <input 
                type="text" 
                placeholder="Search signals..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-[#21acf2] transition-all outline-none"
              />
            </div>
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
          
          {/* Left Column: Input Form */}
          <div className="col-span-8 space-y-8">
            <header>
              <h2 className="text-4xl font-black text-[#212B35] tracking-tight mb-2">Signal to Story</h2>
              <p className="text-slate-500 text-lg">Transform market signals into high-conversion campaign narratives.</p>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Signal Description</label>
                <textarea 
                  value={formData.signal}
                  onChange={(e) => setFormData({...formData, signal: e.target.value})}
                  placeholder="Describe the market shift, consumer sentiment, or technical anomaly detected..."
                  className="w-full h-40 p-5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#21acf2] focus:border-transparent outline-none transition-all resize-none text-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Industry Vertical</label>
                  <div className="relative">
                    <select 
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:ring-2 focus:ring-[#21acf2] outline-none font-medium cursor-pointer"
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                    >
                      <option>FinTech / Web3</option>
                      <option>Aerospace & Defense</option>
                      <option>Renewable Energy</option>
                      <option>Agriculture / Agritech</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Target Cohort</label>
                  <input 
                    type="text"
                    value={formData.cohort}
                    onChange={(e) => setFormData({...formData, cohort: e.target.value})}
                    placeholder="e.g. Gen Z Urban Professionals"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#21acf2] outline-none font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Strategic Campaign Objective</label>
                <div className="relative">
                  <select 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:ring-2 focus:ring-[#21acf2] outline-none font-medium cursor-pointer"
                    value={formData.objective}
                    onChange={(e) => setFormData({...formData, objective: e.target.value})}
                  >
                    <option>Market Dominance / Rebranding</option>
                    <option>Product Launch / Expansion</option>
                    <option>Crisis Management / Mitigation</option>
                    <option>Lead Generation & Authority Building</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                </div>
              </div>

              <button 
                onClick={handleStart}
                className="w-full md:w-auto bg-[#212B35] text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-lg active:scale-95 text-lg group"
              >
                Generate Story Arc
                <Zap size={20} className="group-hover:fill-current" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <StatCard label="Live Market Velocity" value="84.2%" trend="+4.1%" description="Sentiment acceleration in Tech Verticals above baseline." />
              <StatCard label="Active Nodes" value="1,204" subValue="Data signals indexed in the last 60s." />
            </div>
          </div>

          {/* Right Column: Telemetry & Tools */}
          <div className="col-span-4 space-y-8">
            {/* Logic Panel */}
            <div className="bg-[#212B35] text-white rounded-2xl overflow-hidden shadow-xl">
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h3 className="text-xs uppercase font-black tracking-widest opacity-60">SkyWatch Logic</h3>
                <div className="w-2 h-2 rounded-full bg-[#21acf2] animate-pulse"></div>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex justify-between text-[10px] font-mono opacity-50 uppercase tracking-tighter">
                  <span>LAT: 34.0522° N</span>
                  <span>LNG: 118.2437° W</span>
                </div>
                
                {/* Visualizer Placeholder */}
                <div className="aspect-video bg-black/40 rounded-xl relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #21acf2 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                  <Globe className="text-[#21acf2] opacity-40 animate-[spin_20s_linear_infinite]" size={60} />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] uppercase font-bold opacity-50">Signal Lock</span>
                    <span className="text-[10px] uppercase font-bold text-[#21acf2]">Stable</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#21acf2] w-3/4 rounded-full shadow-[0_0_10px_#21acf2]"></div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  <LogicItem icon={<Target size={14} />} title="Orbital Analysis Complete" text="Identified cohort shift in North American tech hubs. Narrative pivot suggested." />
                  <LogicItem icon={<LineChart size={14} />} title="Sentiment Engine" text="Strategic objective aligns with current Q4 volatility metrics." />
                </div>
              </div>
            </div>

            {/* Tools Panel */}
            <div className="bg-[#f0f4ff] rounded-2xl p-8 space-y-6 border border-[#d9e3f1]">
              <h3 className="text-xs uppercase font-black tracking-widest text-slate-400">Recommended Tools</h3>
              <div className="space-y-4">
                <ToolItem icon={<Zap className="text-white" size={16} />} color="bg-blue-500" label="Trend Predictor" />
                <ToolItem icon={<Target className="text-white" size={16} />} color="bg-indigo-500" label="Persona Builder" />
                <ToolItem icon={<FolderSearch className="text-white" size={16} />} color="bg-sky-400" label="Omni-Channel Flow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LogicItem = ({ icon, title, text }) => (
  <div className="flex gap-4">
    <div className="p-2 h-fit bg-white/10 rounded-lg text-[#21acf2]">
      {icon}
    </div>
    <div className="space-y-1">
      <h4 className="text-xs font-black tracking-tight leading-none text-white">{title}</h4>
      <p className="text-[10px] leading-relaxed opacity-60 font-medium text-white">{text}</p>
    </div>
  </div>
);

const ToolItem = ({ icon, color, label }) => (
  <div className="flex items-center gap-4 group cursor-pointer">
    <div className={`${color} p-3 rounded-lg shadow-sm group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <span className="font-bold text-slate-700 group-hover:text-[#21acf2] transition-colors">{label}</span>
  </div>
);

const StatCard = ({ label, value, trend, subValue, description }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex-1">
    <div className="flex flex-col h-full justify-between gap-4">
      <div>
        <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-4">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black text-[#212B35] tracking-tighter">{value}</span>
          {trend && <span className="text-[#21acf2] font-black text-sm">{trend}</span>}
        </div>
      </div>
      {subValue && <p className="text-slate-500 font-bold text-sm leading-tight">{subValue}</p>}
      {description && <p className="text-slate-500 text-sm leading-relaxed">{description}</p>}
    </div>
  </div>
);

export default SkyWatchDashboard;