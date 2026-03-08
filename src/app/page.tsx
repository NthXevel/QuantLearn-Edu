"use client";

import React, { useState } from 'react';
import Sidebar, { TabType } from '@/components/Sidebar';
import AITutorPanel from '@/components/AITutorPanel';
import DashboardView from '@/components/views/DashboardView';
import AlgoBuilderView from '@/components/views/AlgoBuilderView';
import BacktestArenaView from '@/components/views/BacktestArenaView';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isAIOpen, setIsAIOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAIOpen={isAIOpen}
        setIsAIOpen={setIsAIOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="p-8 pb-20">
          <header className="mb-8 flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 capitalize tracking-tight">
                {activeTab.replace(/([A-Z])/g, ' $1').trim()}
              </h2>
              <p className="text-slate-500 mt-1">
                {activeTab === 'dashboard' && 'Your financial journey snapshot.'}
                {activeTab === 'algoBuilder' && 'Build and refine your trading strategy.'}
                {activeTab === 'backtestArena' && 'Analyze your algorithm against historical data.'}
              </p>
            </div>
          </header>

          <div className="mt-6">
            {activeTab === 'dashboard' && <DashboardView onNavigate={setActiveTab} />}
            {activeTab === 'algoBuilder' && <AlgoBuilderView onRunBacktest={() => setActiveTab('backtestArena')} />}
            {activeTab === 'backtestArena' && <BacktestArenaView />}
          </div>
        </div>
      </main>

      {/* AI Tutor Panel */}
      <AITutorPanel isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </div>
  );
}
