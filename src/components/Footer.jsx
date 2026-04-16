const Footer = () => {
  const links = {
    Platform: ['Dashboard', 'Volunteer Portal', 'NGO Hub', 'Donor Console', 'API Access'],
    Solutions: ['Disaster Response', 'Refugee Aid', 'Food Security', 'Health Missions', 'Education'],
    Company: ['About Us', 'Blog', 'Careers', 'Press', 'Partners'],
    Support: ['Documentation', 'Help Center', 'Community', 'Status', 'Contact'],
  };

  return (
    <footer className="relative py-16 px-6 border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-xl font-bold gradient-text">AidLink</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              AI-powered smart resource allocation connecting NGOs and volunteers for faster, more effective humanitarian action.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[
                { label: 'Twitter', icon: 'X' },
                { label: 'LinkedIn', icon: 'in' },
                { label: 'GitHub', icon: '<>' },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all duration-300 text-xs font-bold"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 AidLink Inc. All rights reserved. Built with ❤️ for humanitarian impact.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* SDG badge */}
        <div className="mt-8 flex items-center justify-center gap-3 opacity-60">
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 flex items-center gap-2">
            🌍 Aligned with UN SDG 1, 2, 3, 10, 17
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 flex items-center gap-2">
            🔒 ISO 27001 Certified
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 flex items-center gap-2">
            🌱 Carbon Neutral
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
