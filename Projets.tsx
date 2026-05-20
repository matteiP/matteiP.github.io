import { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faCode, faShieldHalved, faServer } from '@fortawesome/free-solid-svg-icons';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.2 }
    );

    const title = titleRef.current;
    if (title) observer.observe(title);

    return () => {
      if (title) observer.unobserve(title);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid z-0" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-indigo-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
              Disponible pour un stage
            </div>

            {/* Main title */}
            <div ref={titleRef} className="space-y-4">
              <p className="text-indigo-400 text-lg font-medium tracking-wide">Bonjour, je suis</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
                <span className="gradient-text">Mattei Pasquet</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white/90">
                Étudiant BTS SIO{' '}
                <span className="text-indigo-400">SISR</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed">
              Étudiant en BTS SIO option SISR passionné par les réseaux,
              les systèmes et la cybersécurité. Je conçois et sécurise des
              infrastructures IT modernes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollTo('projets')}
                className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold overflow-hidden shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Voir mon portfolio
                  <FontAwesomeIcon icon={faArrowDown} className="group-hover:translate-y-0.5 transition-transform" />
                </span>
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="px-6 py-3 rounded-xl border border-indigo-500/30 text-indigo-400 font-semibold hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all"
              >
                Me contacter
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center lg:justify-start pt-6 border-t border-white/5">
              {[
                { icon: faServer, label: 'Systèmes & Réseaux', value: 'SISR' },
                { icon: faShieldHalved, label: 'Cybersécurité', value: 'ANSSI' },
                { icon: faCode, label: 'Projets', value: '5+' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <FontAwesomeIcon icon={stat.icon} className="text-indigo-400 text-xl mb-1" />
                  <div className="text-white font-bold text-lg">{stat.value}</div>
                  <div className="text-slate-500 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Animated rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-indigo-500/10 animate-spin" style={{ animationDuration: '15s' }} />
                <div className="absolute w-60 h-60 sm:w-64 sm:h-64 rounded-full border border-purple-500/10 animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />
                <div className="absolute w-48 h-48 sm:w-52 sm:h-52 rounded-full border border-indigo-400/20 animate-spin" style={{ animationDuration: '8s' }} />
              </div>

              {/* Central card */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-gradient-to-br from-[#0f0f1a] to-[#1a0f2e] border border-indigo-500/20 flex flex-col items-center justify-center gap-4 glow p-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <FontAwesomeIcon icon={faServer} className="text-white text-3xl" />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-white font-bold text-xl">BTS SIO SISR</p>
                  <p className="text-slate-400 text-sm">Solutions d'Infrastructure,</p>
                  <p className="text-slate-400 text-sm">Systèmes et Réseaux</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">Cisco</span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">Linux</span>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">Windows</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-sm">
        <span>Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-600 flex justify-center p-1">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
