export interface Experience {
  company: string;
  logo?: string;
  role: string;
  period: string;
  location: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    company: 'SIGERIS',
    logo: '/images/companies/sigeris.jpg',
    role: 'Développeur Full Stack',
    period: '2023',
    location: 'Bafoussam, Cameroun',
    description: 'Développement de solutions logicielles pour la gestion d\'entreprise et l\'optimisation des processus métier.',
    technologies: ['PHP', 'Bootstrap', 'MySQL', 'CSS'],
    achievements: [
      'Migration vers une architecture microservices',
    ],
  },
  {
    company: 'ENEO',
    logo: '/images/companies/eneo.png',
    role: 'Inventaire Exhaustif et Gestion de Données',
    period: '2022 & 2024',
    location: 'Bafoussam, Cameroun',
    description: 'Participation à un projet d’inventaire et de gestion de données industrielles, contribution à la gestion de données et optimisation du suivi logistique.',
    technologies: ['//'],
    achievements: [
      'Développement d\'un esprit de collaboration et de travail en équipe',
      
    ],
  },
  {
    company: 'SCHEKINA',
    logo: '/images/companies/schekina.png',
    role: 'Technicien Réseau',
    period: 'Février 2024 - Fin 2024',
    location: 'Bafoussam, Cameroun',
    description: 'Assistance technique pour l’installation et la maintenance du réseau local, configuration du matériel informatique et soutien aux utilisateurs.',
    technologies: ['//'],
    achievements: [
      'Configuration et maintenance du réseau local',
      'Assistance aux utilisateurs pour la résolution de problèmes techniques',
      'Mise en place de mesures de sécurité pour protéger les données et le réseau',
    ],
  },
];