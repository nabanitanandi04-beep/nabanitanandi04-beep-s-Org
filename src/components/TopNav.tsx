import { Search, Bell, Settings } from 'lucide-react';

export function TopNav() {
  return (
    <nav className="fixed top-0 w-full z-40 bg-white/70 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-6 py-3">
      <div className="flex items-center gap-8">
        <span className="text-xl font-extrabold tracking-tight text-primary">Architectural Career Suite</span>
        <div className="hidden md:flex items-center bg-surface-container-low px-4 py-1.5 rounded-lg border border-outline-variant/10">
          <Search className="text-slate-400 w-4 h-4 mr-2" />
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm w-64 placeholder:text-slate-400 outline-none" 
            placeholder="Search architecture jobs..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-200/50 transition-colors rounded-full">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-200/50 transition-colors rounded-full">
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full ring-2 ring-primary-fixed-dim ring-offset-2 overflow-hidden">
          <img 
            alt="User Profile Avatar" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSYAR62F6pLM0iN6MZhM6cXLmbIulAhAF_sU5pcTsWmQihtSLcGrXtai2oophXUX-XpU_DLX41WYjBomijPOtQvuA-dsw8VUdfJAFfXaDO0wE8uz2FnGAaCAls4-2ZkZgFB5tl0gdsmO46gNnbEE8huGeqb5LgINq0RLlvp68sbqjCyVcgkzzaRKosvFcmFhfXNO0XXGsUNOu7qoeN0GVMQJFErkCVyl8C9Wb7Gdvht_Rhs1TpRqbTfohbu-mb6KEAjzfqo0_uy-0"
          />
        </div>
      </div>
    </nav>
  );
}
