import { useEffect, useRef } from 'react';

const features = [
  {
    icon: '📊',
    title: 'Real-Time Dashboard',
    description: 'Monitor all active missions, volunteer deployments, and resource flows in a single live command center updated every second.',
    tags: ['Live Tracking', 'Analytics', 'KPIs'],
    gradient: 'from-blue-600/20 to-blue-900/10',
    border: 'border-blue-500/30',
    accent: 'from-blue-500 to-blue-700',
  },
  {
    icon: '🗺️',
    title: 'Volunteer Tracking',
    description: 'GPS-enabled volunteer location tracking with skills inventory ensures the right person reaches the right place without delay.',
    tags: ['GPS', 'Skills Map', 'ETA Alerts'],
    gradient: 'from-emerald-600/20 to-emerald-900/10',
    border: 'border-emerald-500/30',
    accent: 'from-emerald-500 to-emerald-700',
  },
  {
    icon: '🔔',
    title: 'Smart Alerts',
    description: 'Context-aware notification engine sends priority alerts to the right stakeholders at exactly the right moment — reducing noise and action lag.',
    tags: ['Push Alerts', 'Priority Queues', 'Multi-channel'],
    gradient: 'from-purple-600/20 to-purple-900/10',
    border: 'border-purple-500/30',
    accent: 'from-purple-500 to-purple-700',
  },
  {
    icon: '🤖',
    title: 'AI Resource Optimizer',
    description: 'Predictive algorithms pre-position resources before crises peak, based on weather patterns, historical data, and satellite imagery.',
    tags: ['Prediction', 'ML Model', 'Pre-Positioning'],
    gradient: 'from-yellow-600/20 to-yellow-900/10',
    border: 'border-yellow-500/30',
    accent: 'from-yellow-500 to-yellow-700',
  },
  {
    icon: '📱',
    title: 'Field Mobile App',
    description: 'Offline-capable mobile app for frontline workers to log needs, update statuses, and receive assignments even in low-connectivity environments.',
    tags: ['Offline Mode', 'iOS & Android', 'Voice Input'],
    gradient: 'from-cyan-600/20 to-cyan-900/10',
    border: 'border-cyan-500/30',
    accent: 'from-cyan-500 to-cyan-700',
  },
  {
    icon: '📈',
    title: 'Impact Reporting',
    description: 'Auto-generated donor reports with verified impact metrics, resource utilization rates, and AI-powered outcome predictions.',
    tags: ['Auto Reports', 'Donor Portal', 'SDG Aligned'],
    gradient: 'from-rose-600/20 to-rose-900/10',
    border: 'border-rose-500/30',
    accent: 'from-rose-500 to-rose-700',
  },
];

const Features = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/15 to-transparent pointer-events-none" />
      <div ref={ref} className="section-animate max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium mb-6">
            🚀 Platform Features
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Deliver Impact</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive suite of tools designed specifically for the fast-paced, high-stakes world of humanitarian operations.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`bg-gradient-to-br ${f.gradient} border ${f.border} rounded-3xl p-7 card-hover group`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.accent} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{f.description}</p>
              <div className="flex flex-wrap gap-2">
                {f.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
