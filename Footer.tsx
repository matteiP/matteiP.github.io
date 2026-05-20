import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinux, faWindows } from '@fortawesome/free-brands-svg-icons';
import {
  faNetworkWired,
  faCloud,
  faShieldHalved,
  faCode,
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/utils/cn';

const competences = [
  {
    category: 'Réseaux',
    icon: faNetworkWired,
    skills: [
      { name: 'Configuration routeurs/switchs', level: 85 },
      { name: 'Protocoles TCP/IP, VLAN, OSPF', level: 80 },
      { name: 'Pare-feu & sécurité réseau', level: 75 },
      { name: 'Supervision réseau', level: 70 },
    ],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    textColor: 'text-blue-400',
  },
  {
    category: 'Cisco',
    icon: faNetworkWired,
    skills: [
      { name: 'IOS Configuration', level: 80 },
      { name: 'Packet Tracer', level: 90 },
      { name: 'VLAN & Trunking', level: 78 },
      { name: 'Routage inter-VLAN', level: 72 },
    ],
    color: 'from-cyan-500 to-teal-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    textColor: 'text-cyan-400',
  },
  {
    category: 'Linux',
    icon: faLinux,
    skills: [
      { name: 'Administration système', level: 82 },
      { name: 'Bash / Scripting', level: 75 },
      { name: 'Services (Apache, SSH, DNS)', level: 78 },
      { name: 'Debian / Ubuntu Server', level: 80 },
    ],
    color: 'from-orange-500 to-yellow-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
    textColor: 'text-orange-400',
  },
  {
    category: 'Windows Server',
    icon: faWindows,
    skills: [
      { name: 'Active Directory', level: 85 },
      { name: 'GPO & Stratégies', level: 78 },
      { name: 'DHCP / DNS / IIS', level: 80 },
      { name: 'PowerShell', level: 70 },
    ],
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    textColor: 'text-indigo-400',
  },
  {
    category: 'Virtualisation',
    icon: faCloud,
    skills: [
      { name: 'VMware / VirtualBox', level: 85 },
      { name: 'Hyper-V', level: 72 },
      { name: 'Proxmox', level: 68 },
      { name: 'Docker (notions)', level: 60 },
    ],
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    textColor: 'text-purple-400',
  },
  {
    category: 'Cybersécurité',
    icon: faShieldHalved,
    skills: [
      { name: 'Pare-feu & IDS/IPS', level: 75 },
      { name: 'Analyse de logs', level: 70 },
      { name: 'Durcissement systèmes', level: 72 },
      { name: 'Bonnes pratiques ANSSI', level: 78 },
    ],
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    textColor: 'text-red-400',
  },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-slate-300">{name}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Competences() {
  return (
    <section id="competences" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid z-0" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <FontAwesomeIcon icon={faCode} />
            Compétences techniques
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Mes Compétences</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Des compétences solides en infrastructure, systèmes et réseaux acquises tout au long de ma formation.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competences.map((cat, idx) => (
            <div
              key={idx}
              className={cn(
                'gradient-border rounded-2xl p-6 card-hover',
                cat.bgColor.replace('/10', '/5')
              )}
            >
              {/* Icon */}
              <div
                className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
                  cat.bgColor,
                  cat.borderColor,
                  'border'
                )}
              >
                <FontAwesomeIcon icon={cat.icon} className={cn('text-xl', cat.textColor)} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-5">{cat.category}</h3>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <SkillBar
                    key={i}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    delay={i * 150}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
