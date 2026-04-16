import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    step: '01',
    title: 'Data Ingestion',
    description: 'AidLink ingests real-time data from field sensors, satellite feeds, social media, NGO reports, and government APIs to build a live crisis picture.',
    icon: '📡',
    detail: 'Processes 50,000+ data points per minute',
    color: 'from-blue-600 to-blue-800',
  },
  {
    step: '02',
    title: 'AI Analysis',
    description: 'Our transformer-based ML model analyzes patterns, predicts resource needs, and identifies optimal volunteer-mission pairings using graph neural networks.',
    icon: '🧠',
    detail: '98.7% prediction accuracy in trials',
    color: 'from-purple-600 to-purple-800',
  },
  {
    step: '03',
    title: 'Smart Matching',
    description: 'The matching engine scores all possible pairings across skills, proximity, availability, and language — generating the optimal allocation plan instantly.',
    icon: '🔗',
    detail: 'Sub-second matching for 100K+ entities',
    color: 'from-emerald-600 to-emerald-800',
  },
  {
    step: '04',
    title: 'Deployment & Monitoring',
    description: 'Assignments are pushed to volunteers, status is tracked in real time, and the AI continuously re-optimizes as conditions change on the ground.',
    icon: '🚀',
    detail: 'Continuous learning from every mission',
    color: 'from-amber-600 to-amber-800',
  },
];

const HowAIWorks = () => {
  const ref = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const active = steps[activeStep];

  return (
    <section id="how-it-works" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />
      <div ref={ref} className="section-animate max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-medium mb-6">
            🤖 Under the Hood
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            How the{' '}
            <span className="gradient-text">AI Engine Works</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A four-stage pipeline that transforms raw crisis data into precise, life-saving actions in near real time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Steps timeline */}
          <div className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <button
                key={s.step}
                onClick={() => setActiveStep(i)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                  activeStep === i
                    ? 'bg-white/10 border-white/20 shadow-xl'
                    : 'bg-white/3 border-white/5 hover:bg-white/8 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 ${activeStep === i ? 'scale-110' : ''}`}>
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-500 font-mono">STEP {s.step}</span>
                      {activeStep === i && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">Active</span>
                      )}
                    </div>
                    <h3 className="text-white font-bold">{s.title}</h3>
                  </div>
                </div>
                {activeStep === i && (
                  <p className="text-slate-400 text-sm leading-relaxed mt-3 pl-16">{s.description}</p>
                )}
              </button>
            ))}
          </div>

          {/* Animated visual panel */}
          <div className="relative">
            <div className={`absolute inset-0 bg-gradient-to-br ${active.color} opacity-10 rounded-3xl blur-2xl transition-all duration-700`} />
            <div className="relative glass rounded-3xl p-8 min-h-80 flex flex-col justify-between">
              <div>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${active.color} flex items-center justify-center text-4xl mb-6 shadow-2xl animate-float`}>
                  {active.icon}
                </div>
                <div className="text-slate-500 text-sm font-mono mb-2">STEP {active.step} / {steps.length}</div>
                <h3 className="text-white text-2xl font-black mb-3">{active.title}</h3>
                <p className="text-slate-400 leading-relaxed">{active.description}</p>
              </div>

              <div className="mt-8">
                {/* Progress dots */}
                <div className="flex gap-2 mb-4">
                  {steps.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        activeStep === i
                          ? 'bg-gradient-to-r from-blue-400 to-emerald-400 w-8'
                          : 'bg-white/20 w-4'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-emerald-400">✓</span>
                  <span className="text-slate-400">{active.detail}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech stack badges */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm mb-6 font-medium uppercase tracking-wider">Powered by</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['TensorFlow', 'PyTorch', 'GraphQL', 'Kafka', 'Kubernetes', 'PostGIS', 'Redis', 'WebSocket'].map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-xl glass border border-white/10 text-slate-400 text-sm font-medium hover:text-white hover:border-white/20 transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowAIWorks;
