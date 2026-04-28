import React from 'react';
import { Compass, LayoutDashboard, Briefcase, Brain, BarChart2, HelpCircle, LogOut } from 'lucide-react';
import { ViewState } from '../App';

interface SideNavProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function SideNav({ currentView, onViewChange }: SideNavProps) {
  const navItems: { id: ViewState; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'job-matches', label: 'Job Matches', icon: Briefcase },
    { id: 'skill-lab', label: 'Skill Lab', icon: Brain },
    { id: 'portfolio', label: 'Portfolio', icon: Compass },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen flex flex-col pt-16 w-64 bg-white border-r border-outline-variant/10 z-30">
      <div className="px-6 py-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-md">
            <Compass className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Career Suite</h2>
            <p className="text-[10px] text-slate-500 tracking-widest font-bold">EDITORIAL AUTHORITY</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${
                  isActive
                    ? 'text-primary font-bold border-r-4 border-primary bg-primary/5'
                    : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-headline text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto px-6 pb-8">
        <button className="w-full py-3 bg-primary text-white text-xs font-bold rounded-lg shadow-lg hover:shadow-xl transition-all active:scale-95 mb-6">
          Upgrade to Pro
        </button>
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-slate-900 text-sm transition-colors">
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-slate-900 text-sm transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
