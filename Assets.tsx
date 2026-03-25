import React, { useState } from 'react';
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
  Target,
  FileText,
  Linkedin,
  PenTool,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

const SkyWatchAssets = ({ data, onEditBlog }: any) => {
  const [activeTab, setActiveTab] = useState('Blog Outline');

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
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem icon={<BarChart3 size={20} />} label="Analysis" />
          <NavItem icon={<FolderSearch size={20} />} label="Assets" active />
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
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
              <span className="hover:text-[#21acf2] cursor-pointer">Marketing Workbench</span>
              <span className="text-[#212B35] border-b-2 border-[#21acf2] pb-5 translate-y-2.5">Project Alpha</span>
              <span className="hover:text-[#21acf2] cursor-pointer">Q4 Strategy</span>
            </nav>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#21acf2]" size={16} />
              <input 
                type="text" 
                placeholder="Search assets..." 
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

        {/* Workspace Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <header className="mb-8">
            <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-2">Assets / Campaign Workspace</p>
            <h2 className="text-5xl font-black text-[#212B35] tracking-tight">Signal to Story</h2>
          </header>

          <div className="grid grid-cols-12 gap-8">
            
            {/* Left Column: Asset Viewer */}
            <div className="col-span-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
              {/* Tab Navigation */}
              <div className="flex border-b border-slate-100 bg-slate-50/50">
                <AssetTab label="Content Brief" active={activeTab === 'Content Brief'} onClick={() => setActiveTab('Content Brief')} />
                <AssetTab label="LinkedIn Post" active={activeTab === 'LinkedIn Post'} onClick={() => setActiveTab('LinkedIn Post')} />
                <AssetTab label="Blog Outline" active={activeTab === 'Blog Outline'} onClick={() => setActiveTab('Blog Outline')} />
              </div>

              <div className="p-10 space-y-8 min-h-[600px]">
                {/* Generation Success Alert */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <Zap size={20} className="text-[#21acf2]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#212B35]">Outline finalized and ready for drafting.</h4>
                      <p className="text-xs text-slate-500 font-medium">Strategic alignment verified by AI Logic Engine.</p>
                    </div>
                  </div>
                  <button 
  onClick={onEditBlog}
  className="bg-[#21acf2] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-[#007ab8] transition-all shadow-md active:scale-95"
>
                    <PenTool size={18} />
                    Generate Blog
                  </button>
                </div>

                {/* Content Render Area */}
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#21acf2] mb-4">H1: THE FUTURE OF AUTONOMOUS MARKETING</h3>
                  <p className="text-xl font-medium text-[#212B35] leading-relaxed mb-8">
                    Why signals are the new oil and how to process them for high-fidelity storytelling in satellite imagery workflows.
                  </p>
                  
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-lg font-black text-[#212B35] mb-4">Section 1: The Signal Gap</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3 text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#21acf2] mt-2"></div>
                          <span>Current data fatigue vs. intentional signal capture in GIS industries.</span>
                        </li>
                        <li className="flex items-start gap-3 text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#21acf2] mt-2"></div>
                          <span>Identifying high-propensity triggers in B2B datasets.</span>
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h4 className="text-lg font-black text-[#212B35] mb-4">Section 2: Transforming Data to Narrative</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3 text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#21acf2] mt-2"></div>
                          <span>The SkyWatch Framework for semantic conversion.</span>
                        </li>
                        <li className="flex items-start gap-3 text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#21acf2] mt-2"></div>
                          <span>Bridging the technical and editorial divide with unified access.</span>
                        </li>
                      </ul>
                    </section>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Reasoning & Context */}
            <div className="col-span-4 space-y-8">
              
              {/* Logic Score Card */}
              <div className="bg-[#212B35] text-white rounded-2xl p-8 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                   <Target size={120} className="text-[#21acf2]" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[10px] uppercase font-black tracking-widest text-[#21acf2]">Logic Score</h3>
                    <div className="p-1 bg-[#21acf2] rounded text-[#212B35]"><CheckCircle2 size={14} /></div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-black tracking-tighter">94.8</span>
                    <span className="text-2xl font-bold text-[#21acf2]">%</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed opacity-80 border-t border-white/10 pt-6">
                    High alignment with Q4 strategic objectives and audience sentiment patterns.
                  </p>
                </div>
              </div>

              {/* Strategic Rationale */}
              <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
                <h3 className="text-[10px] uppercase font-black tracking-widest text-slate-400">Strategic Rationale</h3>
                <div className="space-y-6">
                  <RationaleItem 
                    title="Target Resonance" 
                    text="Content leverages top-of-funnel anxiety regarding AI adoption while offering a technical solution." 
                  />
                  <RationaleItem 
                    title="SEO Vector" 
                    text="Optimized for 'Signal Analysis' and 'Autonomous Content' clusters." 
                  />
                </div>
              </div>

              {/* Active Signals Tag Cloud */}
              <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
                <h3 className="text-[10px] uppercase font-black tracking-widest text-slate-400">Active Signals</h3>
                <div className="flex flex-wrap gap-2">
                  <SignalTag label="Cloud Migration" />
                  <SignalTag label="Series B Funding" />
                  <SignalTag label="New CTO Hire" />
                  <SignalTag label="Patent Filing" />
                  <SignalTag label="Market Expansion" />
                </div>
              </div>

              {/* Visual Suggestion */}
              <div className="bg-[#212B35] rounded-2xl overflow-hidden relative group cursor-pointer shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000" 
                  alt="Satellite Visual" 
                  className="w-full h-48 object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#212B35] via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 flex items-center justify-between w-full">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Suggested Hero Visual</span>
                  <ExternalLink size={14} className="text-[#21acf2]" />
                </div>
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

const AssetTab = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-8 py-5 text-sm font-bold transition-all border-b-2 ${
      active 
      ? 'text-[#212B35] border-[#21acf2] bg-white' 
      : 'text-slate-400 border-transparent hover:text-slate-600'
    }`}
  >
    {label}
  </button>
);

const RationaleItem = ({ title, text }) => (
  <div className="pl-4 border-l-2 border-[#21acf2] space-y-1">
    <h4 className="text-xs font-black text-[#212B35] uppercase tracking-tight">{title}</h4>
    <p className="text-xs text-slate-500 font-medium leading-relaxed">{text}</p>
  </div>
);

const SignalTag = ({ label }) => (
  <span className="px-3 py-1.5 bg-slate-100 text-[#212B35] text-[10px] font-black uppercase tracking-wider rounded-lg border border-slate-200 hover:bg-[#21acf2] hover:text-white hover:border-[#21acf2] transition-all cursor-default">
    {label}
  </span>
);

export default SkyWatchAssets;