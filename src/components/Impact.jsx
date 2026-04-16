import { useEffect, useRef, useState } from 'react';

const metrics = [
  { value: 78, suffix: '%', label: 'Faster Crisis Response', icon: '⚡', color: 'from-blue-500 to-blue-700', description: 'Average reduction in time from incident detection to resource deployment' },
  { value: 94, suffix: '%', label: 'Resource Efficiency', icon: '♻️', color: 'from-emerald-500 to-emerald-700', description: 'Of allocated resources reach their intended beneficiaries effectively' },
  { value: 3.2, suffix: 'M', label: 'Lives Impacted', icon: '❤️', color: 'from-rose-500 to-rose-700', description: 'People directly helped through AidLink-coordinated missions' },
  { value: 120, suffix: '+', label: 'Partner NGOs', icon: '🤝', color: 'from-purple-500 to-purple-700', description: 'Organizations actively using AidLink across 47 countries' },
  { value: 99.9, suffix: '%', label: 'Platform Uptime', icon: '🛡️', color: 'from-amber-500 to-amber-700', description: 'Guaranteed availability even during peak crisis events' },
  { value: 42, suffix: '%', label: 'Cost Reduction', icon: '💰', color: 'from-cyan-500 to-cyan-700', description: 'Average operational cost savings for partner organizations' },
];

const testimonials = [
  {
    quote: "AidLink helped us deploy 3x faster after the floods. The AI matching saved us days of coordination.",
    author: "Dr. Amina K.",
    role: "Operations Director, UNHCR East Africa",
    avatar: "AK",
    color: "from-blue-600 to-blue-800",
  },
  {
    quote: "The real-time dashboard gave us unprecedented visibility. We finally know exactly where every resource is.",
    author: "Marco L.",
    role: "Field Coordinator, MSF",
    avatar: "ML",
    color: "from-emerald-600 to-emerald-800",
  },
  {
    quote: "Volunteer skills matching went from a 2-day manual process to instant. It's genuinely transformational.",
    author: "Priya N.",
    role: "Volunteer Manager, Oxfam India",
    avatar: "PN",
    color: "from-purple-600 to-purple-800",
  },
];

function useCountUp(target, duration = 2000, started) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(parseFloat((progress * target).toFixed(1)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, started]);
  return count;
}

const MetricCard = ({ metric, started }) => {
  const count = useCountUp(metric.value, 1800, started);
  return (
    <div className={`bg-gradient-to-br ${metric.color} rounded-3xl p-7 card-hover flex flex-col gap-4`} style={{ background: undefined }}>
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${metric.color} flex items-center justify-center text-2xl shadow-lg`}>
        {metric.icon}
      </div>
      <div>
        <div className="text-4xl font-black text-white">
          {count % 1 === 0 ? Math.floor(count) : count}{metric.suffix}
        </div>
        <div className="text-white/80 font-semibold mt-1">{metric.label}</div>
        <div className="text-white/50 text-xs mt-2 leading-relaxed">{metric.description}</div>
      </div>
    </div>
  );
};

const Impact = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="impact" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/15 to-transparent pointer-events-none" />
      <div ref={ref} className="section-animate max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6">
            📊 Measured Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Real Results,{' '}
            <span className="gradient-text">Real Lives Saved</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Data from 120+ partner organizations across 47 countries, validated by independent auditors.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {metrics.map((m) => (
            <MetricCard key={m.label} metric={m} started={visible} />
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-center text-white font-bold text-2xl mb-8">What Our Partners Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.author} className="glass rounded-3xl p-7 border border-white/10 card-hover">
                <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
                <p className="text-slate-300 text-sm leading-relaxed italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.author}</div>
                    <div className="text-slate-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl p-10 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 opacity-90" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
          <div className="relative">
            <h3 className="text-white text-3xl md:text-4xl font-black mb-4">Ready to Amplify Your Impact?</h3>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Join 120+ NGOs already using AidLink to save more lives with smarter resource allocation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 rounded-2xl bg-white text-blue-700 font-bold text-base hover:bg-blue-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl">
                Request a Demo →
              </button>
              <button className="px-8 py-4 rounded-2xl border-2 border-white/50 text-white font-semibold text-base hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
