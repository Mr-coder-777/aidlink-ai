import { useEffect, useRef } from 'react';

const pillars = [
  {
    icon: '🧠',
    title: 'AI-Based Smart Matching',
    desc: 'Our ML model analyzes skills, location, availability, and mission needs to create perfect volunteer-NGO pairings in real time.',
  },
  {
    icon: '🌐',
    title: 'Unified Command Center',
    desc: 'A single platform where every NGO, volunteer, and donor can collaborate, track progress, and communicate — end to end.',
  },
  {
    icon: '⚡',
    title: 'Instant Deployment',
    desc: 'Automated alert systems trigger the right response within minutes of a new crisis, bypassing bureaucratic delays entirely.',
  },
];

const Solution = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="solution" className="py-24 px-6">
      <div ref={ref} className="section-animate max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6">
              ✅ The AidLink Solution
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Smart Matching,{' '}
              <span className="gradient-text">Zero Waste</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              AidLink's AI engine continuously learns from field data to optimize every resource allocation decision — connecting the right people to the right mission at the right time.
            </p>

            <div className="flex flex-col gap-6">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-4 items-start group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/30 to-emerald-600/30 border border-white/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">{p.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: AI matching visual */}
          <div className="relative">
            {/* Glow backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-emerald-600/20 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8 glow-green">
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse inline-block"></span>
                AI Matching Engine — Live
              </h3>

              {/* Matching rows */}
              {[
                { ngo: 'UNHCR', volunteer: 'Dr. Sarah M.', skill: 'Medical', match: '99%', color: 'bg-emerald-500' },
                { ngo: 'WFP', volunteer: 'James O.', skill: 'Logistics', match: '96%', color: 'bg-blue-500' },
                { ngo: 'UNICEF', volunteer: 'Aisha R.', skill: 'Education', match: '93%', color: 'bg-purple-500' },
                { ngo: 'IRC', volunteer: 'Carlos F.', skill: 'Engineering', match: '91%', color: 'bg-yellow-500' },
              ].map((row, i) => (
                <div key={row.ngo} className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-default" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center text-xs font-bold text-blue-200 flex-shrink-0">
                    {row.ngo.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-semibold truncate">{row.ngo}</div>
                    <div className="text-slate-500 text-xs">{row.skill} needed</div>
                  </div>
                  <div className="w-5 h-5 text-emerald-400 flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-semibold truncate">{row.volunteer}</div>
                    <div className="text-slate-500 text-xs">{row.skill} expert</div>
                  </div>
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-bold text-white ${row.color} flex-shrink-0`}>
                    {row.match}
                  </div>
                </div>
              ))}

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>🤖 AI Confidence Score Threshold: 85%</span>
                <span className="text-emerald-400 font-medium">● System Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
