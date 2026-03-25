'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Dashboard from '@/components/workbench/Dashboard';
import Generating from '@/components/workbench/Generating';
import Assets from '@/components/workbench/Assets';
import BlogEditor from '@/components/workbench/BlogEditor';

export default function SignalToStoryApp() {
  const [view, setView] = useState<'idle' | 'generating' | 'assets' | 'editing'>('idle');
  const [signalData, setSignalData] = useState<any>(null);

  const handleStartSynthesis = (data: any) => {
    setSignalData(data);
    setView('generating');

    setTimeout(() => {
      setView('assets');
    }, 3000);
  };

  return (
    <div className="flex h-screen bg-[#f7f9ff]">
      <Sidebar activeView={view} onViewChange={setView} />

      <main className="flex-1 overflow-hidden p-6">
      {view === 'idle' && <Dashboard onStartSynthesis={handleStartSynthesis} />}

        {view === 'generating' && <Generating data={signalData} />}

        {view === 'assets' && (
          <Assets
            data={signalData}
            onEditBlog={() => setView('editing')}
          />
        )}

        {view === 'editing' && (
          <BlogEditor onBack={() => setView('assets')} />
        )}
      </main>
    </div>
  );
}