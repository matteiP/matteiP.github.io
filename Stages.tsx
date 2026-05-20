import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faSchool, faLaptopCode } from '@fortawesome/free-solid-svg-icons';

const timelineData = [
  {
    year: '2023 - 2025',
    title: 'BTS SIO option SISR',
    subtitle: 'Lycée / École d\'informatique',
    description: 'Formation spécialisée en Solutions d\'Infrastructure, Systèmes et Réseaux. Administration des systèmes Windows et Linux, gestion des réseaux, virtualisation, cybersécurité et supervision des infrastructures IT.',
    icon: faLaptopCode,
    tags: ['Windows Server', 'Linux', 'Cisco', 'Virtualisation', 'Cybersécurité'],
    active: true,
  },
  {
    year: '2021 - 2023',
    title: 'Bac STI2D option SIN',
    subtitle: 'Lycée technologique',
    description: 'Baccalauréat Sciences et Technologies de l\'Industrie et du Développement Durable, option Systèmes d\'Information et Numérique. Découverte de l\'électronique, de la programmation et des systèmes embarqués.',
    icon: faGraduationCap,
    tags: ['Programmation', 'Électronique', 'Systèmes embarqués', 'Réseaux'],
    active: false,
  },
  {
    year: 'Avant 2021',
    title: 'Collège - Brevet des collèges',
    subtitle: 'Collège',
    description: 'Obtention du Diplôme National du Brevet. Découverte des bases de l\'informatique et passion naissante pour les technologies.',
    icon: faSchool,
    tags: ['Informatique', 'Technologie'],
    active: false,
  },
];

export default function Parcours() {
  return (
    <section id="parcours" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-grid z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <FontAwesomeIcon icon={faGraduationCap} />
            Mon parcours
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Parcours Scolaire</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Un cursus orienté vers les systèmes, les réseaux et la cybersécurité.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative timeline-line">
          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-12 last:mb-0 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } flex-col`}
            >
              {/* Timeline dot */}
              <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden lg:block">
                <div
                  className={`w-5 h-5 rounded-full border-2 ${
                    item.active
                      ? 'bg-indigo-500 border-indigo-500 shadow-lg shadow-indigo-500/30'
                      : 'bg-[#0a0a0f] border-indigo-500/40'
                  }`}
                />
              </div>

              {/* Content card */}
              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'} w-full`}>
                <div
                  className={`gradient-border rounded-2xl p-6 card-hover ${
                    item.active ? 'glow-sm' : ''
                  }`}
                >
                  {/* Year badge */}
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                      item.active
                        ? 'bg-indigo-500 text-white'
                        : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                    }`}
                  >
                    {item.year}
                  </span>

                  {/* Icon + Title */}
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      item.active
                        ? 'bg-indigo-500/20 text-indigo-400'
                        : 'bg-white/5 text-slate-400'
                    }`}>
                      <FontAwesomeIcon icon={item.icon} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-indigo-400 text-sm">{item.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 text-xs font-medium border border-white/5 hover:border-indigo-500/30 hover:text-indigo-400 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for opposite side */}
              <div className="lg:w-1/2 hidden lg:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
