import { useEffect, useRef, useState } from 'react';

/* ─── SVG Icon Components ────────────────────────────────────────────── */
const IconMisroute = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <circle cx="24" cy="24" r="22" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" opacity="0.4"/>
    <path d="M14 24h20M28 18l6 6-6 6" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 18l-6 6 6 6" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"/>
    <circle cx="24" cy="24" r="3" fill="#ef4444"/>
  </svg>
);

const IconClock = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <circle cx="24" cy="24" r="18" stroke="#f97316" strokeWidth="2.5" opacity="0.5"/>
    <path d="M24 14v10l6 4" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 8l32 32" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
  </svg>
);

const IconPeople = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <circle cx="18" cy="14" r="6" stroke="#eab308" strokeWidth="2.5"/>
    <circle cx="32" cy="14" r="6" stroke="#eab308" strokeWidth="2.5" opacity="0.5"/>
    <path d="M6 38c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M32 26c4.418 0 8 3.582 8 8" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

const IconFunding = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <rect x="8" y="20" width="32" height="20" rx="4" stroke="#ec4899" strokeWidth="2.5" opacity="0.5"/>
    <path d="M16 20v-4a8 8 0 0116 0v4" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="24" cy="30" r="4" fill="#ec4899" opacity="0.8"/>
    <path d="M24 28v4M22 30h4" stroke="#1e1b4b" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

/* ─── Problem data ───────────────────────────────────────────────────── */
const problems = [
  {
    Icon: IconMisroute,
    title: 'Supplies Reach the Wrong Hands',
    humanImpact:
      'A mother in a flood zone waits days for medicine that was sent 200 km away to an already-stocked warehouse.',
    description:
      'Fragmented coordination between NGOs and agencies causes critical supplies to pile up in the wrong locations — while real need goes unmet.',
    stat: '60%',
    statLabel: 'of resources misallocated',
    color: 'from-red-500/15 to-red-900/10',
    border: 'border-red-500/30',
    accent: 'text-red-400',
    glow: 'shadow-red-500/20',
    pulse: 'bg-red-500',
  },
  {
    Icon: IconClock,
    title: '72 Hours of Silence',
    humanImpact:
      'In the first three days after a disaster, when survival odds fall fastest, aid teams are still arguing over spreadsheets.',
    description:
      'Operating in silos without real-time situational data, organizations cannot adapt to fast-changing field conditions — costing lives.',
    stat: '72 hrs',
    statLabel: 'average response delay',
    color: 'from-orange-500/15 to-orange-900/10',
    border: 'border-orange-500/30',
    accent: 'text-orange-400',
    glow: 'shadow-orange-500/20',
    pulse: 'bg-orange-500',
  },
  {
    Icon: IconPeople,
    title: 'Passionate Volunteers, Wasted',
    humanImpact:
      'A trauma nurse shows up to help, gets assigned to carrying boxes, then quietly never returns. A system not built for people.',
    description:
      'Manual matching processes leave skilled volunteers misplaced or idle, burning out your most dedicated people before they can make an impact.',
    stat: '45%',
    statLabel: 'volunteer capacity wasted',
    color: 'from-yellow-500/15 to-yellow-900/10',
    border: 'border-yellow-500/30',
    accent: 'text-yellow-400',
    glow: 'shadow-yellow-500/20',
    pulse: 'bg-yellow-500',
  },
  {
    Icon: IconFunding,
    title: '$4.2B Lost Every Year',
    humanImpact:
      'Donors give in good faith — but without transparent tracking, their money evaporates into overhead, leaving programs unfunded.',
    description:
      'Lack of smart allocation and accountability erodes donor trust, shrinking future contributions precisely when humanitarian need is growing.',
    stat: '$4.2B',
    statLabel: 'in aid lost annually',
    color: 'from-pink-500/15 to-pink-900/10',
    border: 'border-pink-500/30',
    accent: 'text-pink-400',
    glow: 'shadow-pink-500/20',
    pulse: 'bg-pink-500',
  },
];

/* ─── Animated Stat Number ───────────────────────────────────────────── */
const AnimatedStat = ({ value, accent }) => {
  const [display, setDisplay] = useState('0');
  const hasAnimated = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numMatch = value.match(/[\d.]+/);
          if (!numMatch) { setDisplay(value); return; }
          const target = parseFloat(numMatch[0]);
          const prefix = value.slice(0, numMatch.index);
          const suffix = value.slice(numMatch.index + numMatch[0].length);
          const steps = 40;
          let cur = 0;
          const inc = target / steps;
          let frame = 0;
          const tick = setInterval(() => {
            frame++;
            cur = Math.min(cur + inc, target);
            const disp = Number.isInteger(target)
              ? Math.round(cur)
              : cur.toFixed(1);
            setDisplay(`${prefix}${disp}${suffix}`);
            if (frame >= steps) clearInterval(tick);
          }, 35);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={`text-2xl font-black tabular-nums ${accent}`}>
      {display}
    </span>
  );
};

/* ─── Main Component ─────────────────────────────────────────────────── */
const Problem = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="problem" className="py-28 px-6 relative overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold mb-6 tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Crisis in Humanitarian Aid
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            People Are Suffering{' '}
            <span className="text-red-400 relative">
              Right Now
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 to-transparent rounded-full" />
            </span>
            <br />
            <span className="text-slate-400 text-3xl md:text-4xl font-semibold">
              Not from lack of help — from its chaos.
            </span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Every minute of delay, every misrouted shipment, every unmatched volunteer
            is a real person paying the price. The system isn't failing because no one
            cares — it's failing because no one connected the dots.
          </p>
        </div>

        {/* ── Problem Cards ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className={`group relative bg-gradient-to-br ${p.color} border ${p.border} rounded-3xl p-6 card-hover shadow-lg ${p.glow} transition-all duration-300`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {/* Pulse dot */}
              <span className="absolute top-4 right-4 flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${p.pulse} opacity-50`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${p.pulse} opacity-80`}></span>
              </span>

              {/* Icon */}
              <div className="mb-5 opacity-90 group-hover:scale-110 transition-transform duration-300">
                <p.Icon />
              </div>

              <h3 className="text-white font-bold text-lg mb-2 leading-snug">{p.title}</h3>

              {/* Human story callout */}
              <blockquote className={`text-xs italic ${p.accent} opacity-90 mb-3 border-l-2 ${p.border} pl-2 leading-relaxed`}>
                {p.humanImpact}
              </blockquote>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.description}</p>

              {/* Stat */}
              <div className="border-t border-white/10 pt-4">
                <AnimatedStat value={p.stat} accent={p.accent} />
                <div className="text-slate-500 text-xs mt-1 uppercase tracking-wide">{p.statLabel}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Emotional Bottom Banner ── */}
        <div className="mt-14 relative rounded-3xl overflow-hidden border border-red-500/20 bg-gradient-to-r from-red-950/40 via-slate-900/80 to-red-950/40 backdrop-blur-sm p-8 md:p-10 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(239,68,68,0.08)_0%,transparent_70%)]" />
          <div className="relative z-10">
            <p className="text-2xl md:text-3xl font-black text-white mb-3">
              Every 3 seconds, a child goes without food because of{' '}
              <span className="text-red-400">logistics failures</span>.
            </p>
            <p className="text-slate-400 text-base max-w-2xl mx-auto mb-6">
              The data, the resources, and the people willing to help — they all exist.
              What's missing is intelligent coordination. That's exactly what{' '}
              <span className="text-white font-semibold">AidLink</span> was built to fix.
            </p>
            <div className="inline-flex items-center gap-2 text-red-400 font-semibold text-sm animate-pulse">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              See how we fix this
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Problem;
