import { useEffect, useRef } from 'react';

const Hero = () => {
  const headRef = useRef(null);
  const dashRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const addVisible = (el, delay = 100) => {
      if (!el) return;
      setTimeout(() => el.classList.add('visible'), delay);
    };
    addVisible(headRef.current, 80);
    addVisible(dashRef.current, 300);
    addVisible(statsRef.current, 500);
  }, []);

  const stats = [
    { value: '10K+', label: 'NGOs Connected' },
    { value: '50K+', label: 'Volunteers Active' },
    { value: '98%', label: 'Match Accuracy' },
    { value: '3x', label: 'Faster Response' },
  ];

  const bars = [40, 65, 80, 55, 90, 70, 85, 95];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-20">

      {/* ── Background Atmosphere ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blue orb — top left */}
        <div className="orb-blue absolute top-[15%] left-[10%] w-[480px] h-[480px] rounded-full" />
        {/* Green orb — bottom right */}
        <div className="orb-green absolute bottom-[10%] right-[8%] w-[380px] h-[380px] rounded-full" />
        {/* Centre deep glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-900/8 rounded-full blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">

        {/* Heading block */}
        <div ref={headRef} className="slide-left text-center mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong border border-blue-500/30 text-blue-300 text-sm font-medium mb-8 badge-shimmer">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            AI-Powered Resource Allocation Platform
          </div>

          {/* Main heading — fluid size */}
          <h1 className="display-xl text-center mb-5">
            <span className="gradient-text-animated">AidLink</span>
            <br />
            <span className="text-white">Connect Aid.</span>
            <br />
            <span className="gradient-text">Save Lives Faster.</span>
          </h1>

          <p className="body-lg text-slate-400 max-w-2xl mx-auto mb-8">
            An AI-powered platform that connects NGOs, volunteers, and resources in real-time — ensuring faster response, smarter allocation, and maximum impact.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold text-base shadow-xl glow-blue"
            >
              View Solution →
            </button>
            <button
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-2xl glass-strong border border-white/15 text-white font-semibold text-base hover:bg-white/10 hover:border-white/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              How AI Works
            </button>
          </div>
        </div>

        {/* Dashboard illustration */}
        <div ref={dashRef} className="slide-right w-full max-w-3xl mx-auto animate-float">
          <div className="relative glass-strong rounded-3xl p-6 glow-blue">
            {/* Window chrome */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
              <div className="ml-4 flex-1 h-5 bg-white/8 rounded-full" />
            </div>

            {/* Metric cards */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: 'Active Missions', val: '247', color: 'from-blue-500 to-blue-700', icon: '🌐' },
                { label: 'Volunteers Live', val: '1,893', color: 'from-emerald-500 to-emerald-700', icon: '👥' },
                { label: 'Resources Matched', val: '98%', color: 'from-purple-500 to-purple-700', icon: '🤖' },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`bg-gradient-to-br ${item.color} rounded-2xl p-4 text-center card-hover`}
                >
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-white font-black text-xl">{item.val}</div>
                  <div className="text-white/70 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className="flex gap-2 items-end h-20">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex items-end rounded-t-lg overflow-hidden">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-emerald-500 opacity-75 hover:opacity-100 transition-opacity duration-300"
                    style={{ height: `${h * 0.78}px`, transitionDelay: `${i * 0.05}s` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 text-center text-slate-500 text-xs tracking-wide">
              Real-time Resource Allocation Dashboard
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div ref={statsRef} className="stagger-children grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-strong rounded-2xl p-5 text-center card-hover card-hover-blue group border border-white/5 hover:border-blue-500/25 transition-colors duration-300"
            >
              <div className="text-3xl font-black gradient-text group-hover:scale-105 transition-transform duration-300">
                {s.value}
              </div>
              <div className="text-slate-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
