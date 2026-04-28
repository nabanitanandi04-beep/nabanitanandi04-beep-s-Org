/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { SideNav } from './components/SideNav';
import { Dashboard } from './components/Dashboard';
import { SkillLab } from './components/SkillLab';

export type ViewState = 'dashboard' | 'skill-lab' | 'job-matches' | 'portfolio' | 'analytics';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      <TopNav />
      <SideNav currentView={currentView} onViewChange={setCurrentView} />
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'skill-lab' && <SkillLab />}
      {/* Placeholders for other views */}
      {['job-matches', 'portfolio', 'analytics'].includes(currentView) && (
        <main className="ml-64 pt-20 p-8 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">Coming Soon</h2>
            <p className="text-on-surface-variant">This section is currently under construction.</p>
          </div>
        </main>
      )}
    </div>
  );
}
