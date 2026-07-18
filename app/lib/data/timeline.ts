export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  type: 'education' | 'work' | 'certification' | 'milestone';
  icon?: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    year: '2025',
    title: 'Développeur Full Stack',
    description: 'Début de carrière en tant que développeur Full Stack chez SIGERIS',
    type: 'work',
  },
  {
    id: '2',
    year: '2024',
    title: 'Technicien Réseau',
    description: 'Formation et expérience en tant que technicien réseau chez SCHEKINA',
    type: 'work',
  },
  {
    id: '3',
    year: '2023',
    title: 'Projet ENEO',
    description: 'Participation à un projet d\'inventaire et de gestion de données industrielles',
    type: 'work',
  },
  {
    id: '4',
    year: '2023',
    title: 'Formation en Développement Web',
    description: 'Début de l\'apprentissage du développement web et des technologies modernes',
    type: 'education',
  },
  {
    id: '5',
    year: '2022',
    title: 'Premiers Pas en Programmation',
    description: 'Découverte de la programmation et passion pour le développement',
    type: 'milestone',
  },
];