import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCertificate, faAward, faStar } from '@fortawesome/free-solid-svg-icons';

const certifications = [
  {
    name: 'Cisco CCNA',
    issuer: 'Cisco Networking Academy',
    date: '2025',
    description: 'Certification en administration des réseaux Cisco : routage, switching, VLANs, sécurité réseau et dépannage.',
    level: 'Professionnel',
    color: 'from-cyan-500 to-blue-500',
    bgGlow: 'shadow-cyan-500/20',
    borderGlow: 'border-cyan-500/30',
  },
  {
    name: 'ANSSI - SecNum Académie',
    issuer: 'ANSSI (Agence Nationale de la Sécurité des SI)',
    date: '2025',
    description: 'Formation reconnue par l\'ANSSI sur les fondamentaux de la cybersécurité : menaces, bonnes pratiques et sécurisation des systèmes d\'information.',
    level: 'National',
    color: 'from-indigo-500 to-purple-500',
    bgGlow: 'shadow-indigo-500/20',
    borderGlow: 'border-indigo-500/30',
  },
  {
    name: 'Pix - Compétences Numériques',
    issuer: 'Ministère de l\'Éducation Nationale',
    date: '2024',
    description: 'Certification des compétences numériques : culture numérique, sécurité informatique, programmation et gestion des données.',
    level: 'National',
    color: 'from-emerald-500 to-teal-500',
    bgGlow: 'shadow-emerald-500/20',
    borderGlow: 'border-emerald-500/30',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid z-0" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <FontAwesomeIcon icon={faCertificate} />
            Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Mes Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Des certifications qui valident mon expertise et mon engagement dans les technologies.
          </p>
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className={`gradient-border rounded-2xl p-8 card-hover group text-center relative overflow-hidden`}
            >
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b ${cert.color.replace('from-', 'from-').replace('to-', 'to-')} rounded-2xl blur-xl -z-10`} 
                style={{ background: `radial-gradient(circle at center, var(--tw-gradient-from) 0%, transparent 70%)` }}
              />

              {/* Badge icon */}
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg ${cert.bgGlow} group-hover:scale-110 transition-transform duration-300`}>
                <FontAwesomeIcon icon={faAward} className="text-white text-3xl" />
              </div>

              {/* Level badge */}
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 text-indigo-400 text-xs font-medium border border-indigo-500/20 mb-4">
                <FontAwesomeIcon icon={faStar} className="text-yellow-400 text-[10px]" />
                {cert.level}
              </span>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
                {cert.name}
              </h3>

              {/* Issuer */}
              <p className="text-indigo-400 text-sm font-medium mb-3">{cert.issuer}</p>

              {/* Date */}
              <span className="inline-block px-3 py-1 rounded-lg bg-white/5 text-slate-400 text-xs mb-4">
                {cert.date}
              </span>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed">
                {cert.description}
              </p>

              {/* Decorative bottom line */}
              <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${cert.color} w-12 mx-auto group-hover:w-24 transition-all duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
