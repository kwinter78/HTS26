import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  ChevronLeft, 
  Save, 
  Eye, 
  Send, 
  MoreHorizontal,
  PenTool,
  Sparkles,
  FileText,
  Search,
  Globe,
  Settings,
  LayoutDashboard,
  BarChart3,
  FolderSearch,
  History,
  Plus
} from 'lucide-react';

const SkyWatchBlogEditor = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('The Future of Autonomous Marketing: Why Signals are the New Oil');

  // Simulated "writing" effect
  useEffect(() => {
    if (isGenerating) {
      const text = "In the rapidly evolving landscape of GIS and satellite imagery, the gap between raw data and actionable storytelling is closing. For years, organizations struggled with fragmented procurement—bouncing between providers to piece together a coherent view of their operations. SkyWatch changed that narrative by providing unified access. Today, we're seeing a shift where the signal itself isn't just a data point; it's the foundation of a strategic business decision...";
      let i = 0;
      const interval = setInterval(() => {
        setContent(text.slice(0, i));
        i++;
        if (i > text.length) {
          clearInterval(interval);
          setIsGenerating(false);
        }
      }, 10);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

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
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
              <ChevronLeft size={20} />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Blog Post Editor</h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
              <Save size={16} /> Save Draft
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
              <Eye size={16} /> Preview
            </button>
            <button className="bg-[#212B35] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-black transition-all flex items-center gap-2">
              <Send size={16} /> Publish
            </button>
          </div>
        </header>

        {/* Editor Workspace */}
        <div className="flex-1 overflow-hidden flex">
          
          {/* Main Writing Area */}
          <div className="flex-1 overflow-y-auto bg-white p-12">
            <div className="max-w-3xl mx-auto space-y-8">
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-5xl font-black tracking-tight text-[#212B35] border-none focus:ring-0 placeholder:text-slate-200 p-0"
                placeholder="Article Title..."
              />
              
              <div className="flex items-center gap-4 py-4 border-y border-slate-100 text-xs font-bold uppercase tracking-widest text-slate-400">
                <span className="flex items-center gap-2"><FileText size={14} /> 842 Words</span>
                <span className="flex items-center gap-2 text-[#21acf2]"><Sparkles size={14} /> AI Optimized</span>
                <span className="flex items-center gap-2"><Globe size={14} /> Public Access</span>
              </div>

              <div className="prose prose-slate max-w-none min-h-[500px]">
                {isGenerating ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-[90%]"></div>
                    <div className="h-4 bg-slate-100 rounded w-[95%]"></div>
                  </div>
                ) : (
                  <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full min-h-[600px] text-xl leading-relaxed text-slate-600 border-none focus:ring-0 p-0 resize-none"
                    placeholder="Start writing or use the AI to generate..."
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Assistant Panels */}
          <div className="w-80 bg-[#f7f9ff] border-l border-slate-200 p-6 space-y-6 overflow-y-auto">
            
            {/* AI Control Card */}
            <div className="bg-[#212B35] text-white rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#21acf2]">
                <Zap size={16} />
                <h3 className="text-[10px] font-black uppercase tracking-widest">Strategist Assistant</h3>
              </div>
              <p className="text-xs opacity-70 leading-relaxed">
                I'm ready to expand your outline into a high-fidelity blog post using SkyWatch guidelines.
              </p>
              <button 
                onClick={() => setIsGenerating(true)}
                disabled={isGenerating}
                className="w-full bg-[#21acf2] hover:bg-[#007ab8] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <PenTool size={18} />
                {isGenerating ? 'Writing...' : 'Write Full Post'}
              </button>
            </div>

            {/* SEO & Metadata */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">SEO & Metadata</h3>
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Primary Keyword</label>
                  <div className="flex items-center justify-between text-xs font-bold text-[#212B35]">
                    <span>Signal Analysis</span>
                    <span className="text-[#21acf2]">High</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Slug</label>
                  <p className="text-xs font-mono text-slate-500">/future-autonomous-marketing</p>
                </div>
              </div>
            </div>

            {/* Strategic Rationale Refresher */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Strategic Angle</h3>
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  "Focus on operational impact of satellite imagery for B2B tech leaders. Avoid procurement jargon."
                </p>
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

export default SkyWatchBlogEditor;