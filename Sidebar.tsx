import { LayoutDashboard, BarChart3, FolderSearch, History, Zap, Settings, Plus } from 'lucide-react';

const Sidebar = ({ activeView, onViewChange }) => {
  return (
    <aside className="w-64 bg-[#212B35] text-white flex flex-col h-full shadow-xl z-20">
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
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={activeView === 'idle'} 
          onClick={() => onViewChange('idle')} 
        />
        <NavItem icon={<BarChart3 size={20} />} label="Analysis" />
        <NavItem 
          icon={<FolderSearch size={20} />} 
          label="Assets" 
          active={activeView === 'assets' || activeView === 'editing'} 
          onClick={() => onViewChange('assets')}
        />
        <NavItem icon={<History size={20} />} label="History" />
      </nav>

      <div className="px-4 pb-6 space-y-4">
        <button className="w-full bg-[#21acf2] hover:bg-[#007ab8] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
          <Plus size={18} /> New Campaign
        </button>
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
      active ? 'bg-[#21acf2] text-white shadow-lg shadow-[#21acf2]/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="font-bold text-sm tracking-tight">{label}</span>
  </div>
);

export default Sidebar;