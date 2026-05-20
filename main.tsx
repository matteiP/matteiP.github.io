import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faCalendarAlt, faMapMarkerAlt, faCheckCircle, faServer, faShieldHalved } from '@fortawesome/free-solid-svg-icons';

const stages = [
  {
    company: 'TechSolutions SARL',
    location: 'Paris, France',
    period: 'Mai - Juin 2025 (6 semaines)',
    role: 'Administrateur Systèmes & Réseaux Junior',
    description: 'Stage de première année BTS SIO SISR au sein d\'une entreprise de services numériques spécialisée dans l\'infogérance.',
    missions: [
      'Installation et configuration de serveurs Windows Server 2022',
      'Mise en place d\'un Active Directory et gestion des utilisateurs',
      'Configuration de GPO pour la sécurité des postes clients',
      'Participation à la migration de serveurs physiques vers VMware',
      'Documentation des procédures d\'administration',
    ],
    technologies: ['Windows Server 2022', 'Active Directory', 'VMware vSphere', 'PowerShell', 'GLPI'],
    color: 'from-indigo-500 to-blue-500',
    icon: faServer,
  },
  {
    company: 'CyberDefense Consulting',
    location: 'Lyon, France',
    period: 'Janvier - Février 2026 (6 semaines)',
    role: 'Technicien Réseaux & Sécurité Junior',
    description: 'Stage de deuxième année BTS SIO SISR dans un cabinet de conseil en cybersécurité et infrastructure réseau.',
    missions: [
      'Configuration et sécurisation de switches et routeurs Cisco',
      'Mise en place de VLANs et de règles de filtrage inter-VLAN',
      'Déploiement d\'un pare-feu pfSense avec règles IDS/IPS',
      'Audit de sécurité du réseau et correction des vulnérabilités',
      'Supervision réseau avec Zabbix et création de tableaux de bord',
    ],
    technologies: ['Cisco IOS', 'pfSense', 'VLAN', 'Zabbix', 'Wireshark', 'Kali Linux'],
    color: 'from-purple-500 to-pink-500',
    icon: faShieldHalved,
  },
];

export default function Stages() {
  return (
    <section id="stages" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <FontAwesomeIcon icon={faBriefcase} />
            Expérience professionnelle
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Mes Stages</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Deux expériences enrichissantes en entreprise qui m'ont permis de mettre en pratique mes compétences.
          </p>
        </div>

        {/* Stages grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {stages.map((stage, idx) => (
            <div
              key={idx}
              className="gradient-border rounded-2xl p-6 sm:p-8 card-hover group"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br ${stage.color} shadow-lg`}
                >
                  <FontAwesomeIcon icon={stage.icon} className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:gradient-text transition-all">
                    {stage.company}
                  </h3>
                  <p className="text-indigo-400 text-sm font-medium">{stage.role}</p>
                </div>
              </div>

              {/* Info badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-indigo-400" />
                  {stage.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs">
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-indigo-400" />
                  {stage.period}
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-400 mb-6 leading-relaxed">{stage.description}</p>

              {/* Missions */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-green-400 text-sm" />
                  Missions réalisées
                </h4>
                <ul className="space-y-2">
                  {stage.missions.map((mission, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                      {mission}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-white font-semibold mb-3">Technologies utilisées</h4>
                <div className="flex flex-wrap gap-2">
                  {stage.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
