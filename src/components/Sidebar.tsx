import React from 'react';
import { LayoutDashboard, Settings2, BarChart2, MessageSquare } from 'lucide-react';

export type TabType = 'dashboard' | 'algoBuilder' | 'backtestArena';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isAIOpen: boolean;
  setIsAIOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isAIOpen, setIsAIOpen }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'algoBuilder', label: 'Algo Builder', icon: Settings2 },
    { id: 'backtestArena', label: 'Backtest Arena', icon: BarChart2 },
  ] as const;

  return (
    <div className="w-64 bg-brand-blue text-white h-screen flex flex-col shadow-xl z-10 transition-all duration-300">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-brand-green tracking-wider flex items-center gap-2">
          <span>QuantLearn</span>
          <span className="text-white">Edu</span>
        </h1>
        <p className="text-xs text-blue-200 mt-1">Trading Simulator</p>
      </div>

      <nav className="flex-1 mt-6">
        <ul className="space-y-2 px-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-brand-green/20 text-brand-green shadow-sm' 
                      : 'hover:bg-white/10 text-gray-300 hover:text-white'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'text-brand-green' : ''} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 mb-4">
        <button
          onClick={() => setIsAIOpen(!isAIOpen)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 border border-brand-green/30 ${
            isAIOpen
              ? 'bg-brand-green text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]'
              : 'bg-brand-blue-dark text-brand-green hover:bg-brand-green/10'
          }`}
        >
          <MessageSquare size={20} />
          <span className="font-medium">AI Tutor</span>
          {/* Unread indicator mockup */}
          {!isAIOpen && (
            <span className="ml-auto w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
