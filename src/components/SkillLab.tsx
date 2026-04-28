import { useState } from 'react';
import { Award, CheckCircle2, Plus, Users, ShieldCheck } from 'lucide-react';

type Skill = {
  id: string;
  name: string;
  endorsements: number;
  endorsedByMe: boolean;
};

type Peer = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  skills: Skill[];
};

const INITIAL_PEERS: Peer[] = [
  {
    id: 'p1',
    name: 'Elena Rodriguez',
    role: 'Senior Parametric Designer',
    avatar: 'https://i.pravatar.cc/150?u=elena',
    skills: [
      { id: 's1', name: 'Grasshopper 3D', endorsements: 24, endorsedByMe: true },
      { id: 's2', name: 'Computational Design', endorsements: 18, endorsedByMe: false },
      { id: 's3', name: 'Rhino', endorsements: 31, endorsedByMe: false },
    ],
  },
  {
    id: 'p2',
    name: 'Marcus Chen',
    role: 'BIM Manager',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
    skills: [
      { id: 's4', name: 'Revit API', endorsements: 42, endorsedByMe: false },
      { id: 's5', name: 'Clash Detection', endorsements: 28, endorsedByMe: true },
      { id: 's6', name: 'Navisworks', endorsements: 15, endorsedByMe: false },
    ],
  },
  {
    id: 'p3',
    name: 'Sarah Jenkins',
    role: 'Sustainability Lead',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    skills: [
      { id: 's7', name: 'LEED Certification', endorsements: 37, endorsedByMe: false },
      { id: 's8', name: 'Energy Modeling', endorsements: 22, endorsedByMe: false },
      { id: 's9', name: 'Carbon Accounting', endorsements: 19, endorsedByMe: true },
    ],
  },
];

export function SkillLab() {
  const [peers, setPeers] = useState<Peer[]>(INITIAL_PEERS);

  const toggleEndorsement = (peerId: string, skillId: string) => {
    setPeers((prevPeers) =>
      prevPeers.map((peer) => {
        if (peer.id !== peerId) return peer;
        return {
          ...peer,
          skills: peer.skills.map((skill) => {
            if (skill.id !== skillId) return skill;
            const isEndorsing = !skill.endorsedByMe;
            return {
              ...skill,
              endorsedByMe: isEndorsing,
              endorsements: skill.endorsements + (isEndorsing ? 1 : -1),
            };
          }),
        };
      })
    );
  };

  return (
    <main className="ml-64 pt-20 p-8 min-h-screen">
      {/* Header */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="font-headline text-on-surface text-4xl font-extrabold tracking-tight mb-2">Skill Laboratory</h1>
          <p className="text-on-surface-variant text-lg">Validate and endorse peer competencies across your network.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-6 py-3 rounded-xl border border-outline-variant/10 shadow-sm flex items-center gap-4">
            <ShieldCheck className="text-primary w-5 h-5" />
            <span className="text-sm font-bold text-primary tracking-wide">TRUST NETWORK ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-3d rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start z-10">
            <div className="bg-white w-12 h-12 rounded-xl shadow-sm flex items-center justify-center">
              <Award className="text-primary w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-primary/60 tracking-widest uppercase">Endorsements Received</p>
              <h4 className="text-3xl font-headline font-extrabold text-primary mt-1">142</h4>
            </div>
          </div>
        </div>
        
        <div className="glass-3d rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/5 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start z-10">
            <div className="bg-white w-12 h-12 rounded-xl shadow-sm flex items-center justify-center">
              <CheckCircle2 className="text-secondary w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-secondary/60 tracking-widest uppercase">Endorsements Given</p>
              <h4 className="text-3xl font-headline font-extrabold text-secondary mt-1">38</h4>
            </div>
          </div>
        </div>

        <div className="glass-3d-dark rounded-2xl p-6 relative overflow-hidden text-white">
          <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start z-10">
            <div className="bg-white/10 w-12 h-12 rounded-xl backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Users className="text-white w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-white/50 tracking-widest uppercase">Network Rank</p>
              <h4 className="text-3xl font-headline font-extrabold mt-1">Top 5%</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Peer Endorsements Section */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="font-headline text-2xl font-bold text-on-surface">Peer Endorsements</h3>
            <p className="text-sm text-outline mt-1 font-medium">Strengthen your firm's capability matrix by validating colleague skills.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {peers.map((peer) => (
            <div key={peer.id} className="float-3d bg-white rounded-2xl p-6 border border-outline-variant/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] flex flex-col">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-outline-variant/10">
                <img src={peer.avatar} alt={peer.name} className="w-14 h-14 rounded-full border-2 border-surface-container-highest" />
                <div>
                  <h4 className="font-headline text-lg font-bold text-on-surface leading-tight">{peer.name}</h4>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">{peer.role}</p>
                </div>
              </div>
              
              <div className="flex-grow space-y-3">
                {peer.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between bg-surface-container-low rounded-xl p-3 border border-outline-variant/5">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface">{skill.name}</span>
                        <span className="text-[10px] font-bold text-outline uppercase tracking-wider mt-0.5">
                          {skill.endorsements} Endorsements
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleEndorsement(peer.id, skill.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        skill.endorsedByMe
                          ? 'bg-green-100 text-green-700 shadow-inner border border-green-200'
                          : 'bg-white text-slate-400 hover:text-primary hover:bg-primary/5 border border-outline-variant/20 shadow-sm'
                      }`}
                      title={skill.endorsedByMe ? "Remove Endorsement" : "Endorse Skill"}
                    >
                      {skill.endorsedByMe ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer Spacer */}
      <footer className="py-12 mt-12 border-t border-outline-variant/10 text-center">
        <p className="text-outline text-[10px] tracking-[0.2em] font-bold uppercase opacity-60">Architectural Career Suite • v4.2.0 • Data refreshes in 4 minutes</p>
      </footer>
    </main>
  );
}
