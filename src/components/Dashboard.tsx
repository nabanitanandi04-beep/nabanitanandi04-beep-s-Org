import { ArrowRight, FileText, Network, Building2, Building, ChevronLeft, ChevronRight } from 'lucide-react';

export function Dashboard() {
  return (
    <main className="ml-64 pt-20 p-8 min-h-screen">
      {/* Header */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="font-headline text-on-surface text-4xl font-extrabold tracking-tight mb-2">Welcome back, Arthur.</h1>
          <p className="text-on-surface-variant text-lg">Your career trajectory is trending <span className="text-primary font-semibold">12% higher</span> this month.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-6 py-3 rounded-xl border border-outline-variant/10 shadow-sm flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-sm font-bold text-primary tracking-wide">LIVE ANALYSIS ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Career Trajectory Graph */}
        <section className="col-span-12 lg:col-span-8 bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] p-8 border border-outline-variant/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-headline text-xl font-bold text-on-surface">Career Trajectory</h3>
            <div className="flex gap-1 p-1 bg-surface-container-low rounded-full">
              <button className="px-4 py-1 text-[10px] font-bold text-slate-500 rounded-full hover:bg-white transition-colors">QUARTERLY</button>
              <button className="px-4 py-1 bg-primary text-white text-[10px] font-bold rounded-full shadow-md">ANNUAL</button>
            </div>
          </div>
          
          {/* 3D Bar Chart */}
          <div className="h-64 w-full relative flex items-end justify-between gap-6 px-4">
            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-slate-100"></div>
            <div className="w-12 bar-3d bg-slate-100 rounded-t-lg h-[35%] transition-all duration-500 hover:h-[40%]"></div>
            <div className="w-12 bar-3d bg-slate-200 rounded-t-lg h-[45%] transition-all duration-500 hover:h-[50%]"></div>
            <div className="w-12 bar-3d bg-blue-200 rounded-t-lg h-[65%] transition-all duration-500 hover:h-[70%]"></div>
            <div className="w-12 bar-3d bg-blue-300/60 rounded-t-lg h-[55%] transition-all duration-500 hover:h-[60%]"></div>
            <div className="w-12 bar-3d bg-primary/80 rounded-t-lg h-[85%] transition-all duration-500 hover:h-[90%] shadow-[0_10px_20px_rgba(26,35,126,0.2)]"></div>
            <div className="w-12 bar-3d bg-primary rounded-t-lg h-[100%] transition-all duration-500 hover:h-[105%] shadow-[0_15px_25px_rgba(26,35,126,0.3)]"></div>
            <div className="w-12 bar-3d bg-slate-300/50 rounded-t-lg h-[75%] transition-all duration-500 hover:h-[80%]"></div>
            <div className="w-12 bar-3d bg-slate-200 rounded-t-lg h-[60%] transition-all duration-500 hover:h-[65%]"></div>
          </div>
          
          <div className="mt-8 flex justify-between items-center border-t border-slate-50 pt-6">
            <div className="flex items-center gap-10">
              <div>
                <p className="text-[10px] text-outline font-bold tracking-widest uppercase mb-1">Current Level</p>
                <p className="font-headline text-lg font-bold">Senior Associate</p>
              </div>
              <div>
                <p className="text-[10px] text-outline font-bold tracking-widest uppercase mb-1">Next Milestone</p>
                <p className="font-headline text-lg font-bold text-primary">Design Principal</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
              View Detailed Roadmap <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Metrics Column */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          {/* CV Strength Card */}
          <div className="glass-3d rounded-2xl p-6 flex flex-col justify-between h-1/2 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="flex justify-between items-start z-10">
              <div className="icon-floating bg-white w-14 h-14 rounded-xl shadow-lg flex items-center justify-center">
                <FileText className="text-primary w-8 h-8" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-primary/60 tracking-widest uppercase">CV Strength</p>
                <h4 className="text-4xl font-headline font-extrabold text-primary">92%</h4>
              </div>
            </div>
            <div className="z-10 mt-4">
              <div className="h-3 w-full bg-white/50 rounded-full overflow-hidden mb-3 border border-white/40 shadow-inner">
                <div className="h-full bg-gradient-to-r from-primary/80 to-primary w-[92%] rounded-full shadow-[0_0_8px_rgba(26,35,126,0.3)]"></div>
              </div>
              <p className="text-[11px] text-on-surface-variant font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                Add "BIM Leadership" to reach 95%
              </p>
            </div>
          </div>

          {/* Network Reach Card */}
          <div className="glass-3d-dark rounded-2xl p-6 flex flex-col justify-between h-1/2 relative overflow-hidden text-white">
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
            <div className="flex justify-between items-start z-10">
              <div className="icon-floating bg-white/10 w-14 h-14 rounded-xl backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Network className="text-white w-8 h-8" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-white/50 tracking-widest uppercase">Network Reach</p>
                <h4 className="text-4xl font-headline font-extrabold">4.8k</h4>
              </div>
            </div>
            <div className="flex items-center justify-between z-10 mt-4">
              <div className="flex -space-x-3">
                <img alt="network-1" className="w-9 h-9 rounded-full border-2 border-[#1A237E] shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsJfopootuWKYAEEnEji8Im5MymzVsFWu3TO6se72V_2OOKAiYAtikkw8A4fazfzZCAqkKJpeErKhlTZYfF4lyWzw0xb7jfrv8rvW_vky9ewJ8cXwnDYSy7lAML2yTEa1Q3vCfaEOYgAOfaZJlnTZiPltDzXOVoyfScNhKkVhdV7t_ilSu8gP0ERMQyfpbc5gMgIxZqgzFxDb4P1lH9uwY9CJDez2wg2V44D5DBLo7QK1Nc5dBjK98chnHJSVdrshs1jrDYxXlgN0" />
                <img alt="network-2" className="w-9 h-9 rounded-full border-2 border-[#1A237E] shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgLSF3HRMBPqYtdRQH59_zTyFHyoJikPJEwEBuKxQTpbzkBXohdrd0OinncgBIn8JW8tAOilMPO_KoRTZWntHVWyjji7Jy2h3uS_bDN60wthBNyBKDxjsyYATABsE5HhOQxRLUBGPTkb1pnJwouNOW--phgwpjvUWA6OSwz7MrVOMxyqopPhgboO3dSqt1UzMClyhuTYCcyIWxOzOLGn3Y8K3NxNL01jrBJFt8j1HU7XEuLIdM_XQoHV0hGqnxRTYyb7KVQDunnNI" />
                <div className="w-9 h-9 rounded-full border-2 border-[#1A237E] bg-white/10 backdrop-blur-md flex items-center justify-center text-xs font-bold">+12</div>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Global Industry Nodes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Match Section */}
      <section className="col-span-12 mt-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="font-headline text-2xl font-bold text-on-surface">Quick Matches</h3>
            <p className="text-sm text-outline mt-1 font-medium">Hyper-curated for your current skill laboratory results</p>
          </div>
          <a className="text-sm font-bold text-primary hover:underline" href="#">See all matches</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Match Card 1 */}
          <div className="float-3d bg-white rounded-2xl p-6 border border-outline-variant/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shadow-inner border border-white">
                <Building2 className="text-primary w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-extrabold rounded-full border border-green-100">98% MATCH</span>
            </div>
            <h4 className="font-headline text-lg font-bold mb-1 text-on-surface">Senior Design Lead</h4>
            <p className="text-sm text-on-surface-variant mb-6 font-medium">Foster + Partners • London, UK</p>
            <div className="flex gap-2 mb-8">
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">Sustainability</span>
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">Revit Expert</span>
            </div>
            <button className="w-full py-3 bg-primary text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all">Apply Instantly</button>
          </div>

          {/* Match Card 2 */}
          <div className="float-3d bg-white rounded-2xl p-6 border border-outline-variant/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shadow-inner border border-white">
                <Building className="text-primary w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-extrabold rounded-full border border-green-100">94% MATCH</span>
            </div>
            <h4 className="font-headline text-lg font-bold mb-1 text-on-surface">Urban Planner</h4>
            <p className="text-sm text-on-surface-variant mb-6 font-medium">Gensler • New York, NY</p>
            <div className="flex gap-2 mb-8">
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">City Works</span>
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">Mixed Use</span>
            </div>
            <button className="w-full py-3 bg-primary text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all">Apply Instantly</button>
          </div>

          {/* Match Card 3 */}
          <div className="float-3d bg-white rounded-2xl p-6 border border-outline-variant/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shadow-inner border border-white">
                <Building className="text-primary w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-extrabold rounded-full border border-green-100">91% MATCH</span>
            </div>
            <h4 className="font-headline text-lg font-bold mb-1 text-on-surface">Project Architect</h4>
            <p className="text-sm text-on-surface-variant mb-6 font-medium">Zaha Hadid • Dubai, UAE</p>
            <div className="flex gap-2 mb-8">
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">Parametric</span>
              <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded text-slate-500 uppercase tracking-tighter">Facade</span>
            </div>
            <button className="w-full py-3 bg-primary text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all">Apply Instantly</button>
          </div>
        </div>
      </section>

      {/* Editorial Recommendations */}
      <section className="col-span-12 grid grid-cols-12 gap-6 mt-10">
        <div className="col-span-12 flex justify-between items-center mb-4">
          <h3 className="font-headline text-2xl font-bold text-on-surface">Editorial Recommendations</h3>
          <div className="h-[1px] flex-grow mx-8 bg-outline-variant/20"></div>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <article className="col-span-12 md:col-span-4 relative group overflow-hidden rounded-2xl h-80 shadow-lg">
          <img alt="editorial-1" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQvZY4TAGVfc1VPVcxCe5H0OPFEQDB_L2XMHUtRUqBFGWOqEor35FDDPKLUveSq5yJbU_4VWbQIfA2WyWt5XuyQMLPZ7rNWCoUxz9AWzJgk55Nh39U42dncJVtzOE9wOkuBL0bg6zIJh1nn7i2lcfmqDuDTX2toDh_Lu5vOtqL3Ax-5Izs1Yoeck06xr7PFXNwJANd4L1NE0NWQfhDeoLhU4lI3fNK9K-BRb1d_igNSkKGoUPybITrlUM5LumYvX6pK4M2bO3o5Do" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 p-6">
            <span className="px-2 py-1 bg-primary text-white text-[9px] font-extrabold rounded tracking-widest uppercase mb-3 inline-block">MASTERCLASS</span>
            <h4 className="text-white font-headline text-xl font-bold leading-tight">Mastering Generative AI in Urban Planning</h4>
            <p className="text-white/70 text-sm mt-2 line-clamp-2">Learn how top firms are utilizing diffusion models to iterate 5x faster on site plans.</p>
          </div>
        </article>

        <article className="col-span-12 md:col-span-4 relative group overflow-hidden rounded-2xl h-80 shadow-lg">
          <img alt="editorial-2" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFxRUjBIUMqdNdNZsUWpnada3ajjuO-BSculqPuu-m7WajDeJgpii6X0sIXq4BxPt5AHxhIFuZT00RIVNr4hYXrnUhvFyI1GaWo1-FY8CMAIV0jgjMnX9l5hEPuJFmdWAewVmWX_hJHCja6PVXGuCg8bQQD0VQKavy240FRNAOtNCquWS980YJcPm99bCv2hnezsfs-DbBejHA31MmVdYaO6XZ6JXJR0InWt7TfV9-2hVIPg5zur-NF8m8HE1cRj_WGntVuHtFO2I" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent"></div>
          <div className="absolute bottom-0 p-6">
            <span className="px-2 py-1 bg-white/20 backdrop-blur-md text-white text-[9px] font-extrabold rounded tracking-widest uppercase mb-3 inline-block border border-white/20">SKILL LAB</span>
            <h4 className="text-white font-headline text-xl font-bold leading-tight">The Sustainable Materials Revolution 2024</h4>
            <p className="text-white/70 text-sm mt-2 line-clamp-2">A guide to the new carbon-negative concretes hitting the market this year.</p>
          </div>
        </article>

        <article className="col-span-12 md:col-span-4 relative group overflow-hidden rounded-2xl h-80 shadow-lg border border-outline-variant/10">
          <img alt="editorial-3" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Q37I-pvNRcDxeIIwTvMqKNPUrkVcicCjuHpmVzBEamvlByi2oO-gm7tB2s-b3rvjgY1kJzRjvtDJUkQPLS4RMt4ysAItc3XIeSf3_6o54efOvjik49qXZShHdEPdR2oACUFK1AkomWHFY0Mmp38ESMnx7u2Ndio5iOSe7IfL0UPKp3nuqpmX8xfgn3rGWEtXUgVrWFrtYm0Mc4yGRX1hAxQTKG27oTFLV8ysrZGyo1wBNX9hBA5Gsn4Z2HMdojKKLdwmu684_Qg" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
          <div className="absolute bottom-0 p-6 w-full">
            <span className="px-2 py-1 bg-slate-100 text-slate-800 text-[9px] font-extrabold rounded tracking-widest uppercase mb-3 inline-block">INTERVIEW</span>
            <h4 className="text-slate-900 font-headline text-xl font-bold leading-tight">Beyond the Blueprint: Arthur Gensler's Legacy</h4>
            <p className="text-slate-600 text-sm mt-2 line-clamp-2">Exploring the leadership principles that built the world's largest firm.</p>
          </div>
        </article>
      </section>

      {/* Footer Spacer */}
      <footer className="py-12 mt-12 border-t border-outline-variant/10 text-center">
        <p className="text-outline text-[10px] tracking-[0.2em] font-bold uppercase opacity-60">Architectural Career Suite • v4.2.0 • Data refreshes in 4 minutes</p>
      </footer>
    </main>
  );
}
