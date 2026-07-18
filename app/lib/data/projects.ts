export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  technologies: string[];
  problem: string;
  solution: string;
  results: string;
  metrics?: Array<{
    value: string;
    label: string;
  }>;
  githubUrl?: string;
  liveUrl?: string;
}


export const projects: Project[] = [

  {
    slug: "cybershield-ai",

    title: "CyberShield AI",

    category: "Intelligence Artificielle • Cybersécurité",

    shortDescription:
      "Plateforme intelligente de détection et prévention des intrusions réseau basée sur l'IA.",


    description:
      "CyberShield AI est une solution de cybersécurité intelligente capable d'analyser le trafic réseau, détecter les comportements suspects et assister les équipes de sécurité dans la réponse aux incidents.",


    coverImage:
      "/images/projects/cybershield-ai/cover.jpg",


    technologies: [
      "Python",
      "Django",
      "React",
      "Machine Learning",
      "LLaMA 3",
      "PostgreSQL",
      "Docker",
      "Cybersecurity"
    ],


    problem:
      "Les systèmes traditionnels de sécurité rencontrent des difficultés pour identifier les nouvelles menaces et génèrent souvent trop de faux positifs.",


    solution:
      "Développement d'un système IDS/IPS intelligent utilisant l'apprentissage automatique pour analyser les anomalies réseau en temps réel.",


    results:
      "Amélioration de la détection des menaces et réduction significative des alertes inutiles grâce aux modèles IA.",


    metrics:[
      {
        value:"95%",
        label:"Détection des menaces"
      },
      {
        value:"80%",
        label:"Réduction faux positifs"
      },
      {
        value:"Temps réel",
        label:"Analyse réseau"
      }
    ],


    githubUrl:
      "https://github.com/Aurluce/cybershield-ai"
  },





  {
    slug:"hiremind-ai",

    title:"HireMind AI",

    category:
      "Intelligence Artificielle • SaaS • Recrutement",


    shortDescription:
      "Plateforme SaaS intelligente pour automatiser le recrutement grâce à l'IA.",


    description:
      "HireMind AI analyse automatiquement les CV, extrait les compétences des candidats et réalise un matching intelligent entre profils et offres d'emploi.",


    coverImage:
      "/images/projects/hiremind-ai/cover.jpg",


    technologies:[
      "Next.js",
      "React",
      "Django",
      "Python",
      "Groq AI",
      "LLaMA 3",
      "PostgreSQL",
      "TailwindCSS"
    ],


    problem:
      "Les recruteurs passent énormément de temps à analyser manuellement les candidatures et identifier les profils pertinents.",


    solution:
      "Création d'une plateforme utilisant l'intelligence artificielle pour automatiser l'analyse des CV et recommander les meilleurs candidats.",


    results:
      "Optimisation du processus de recrutement et amélioration de la pertinence des correspondances candidat-poste.",


    metrics:[
      {
        value:"70%",
        label:"Temps économisé"
      },
      {
        value:"IA",
        label:"Matching intelligent"
      },
      {
        value:"1000+",
        label:"CV analysables"
      }
    ],


    githubUrl:
      "https://github.com/Aurluce/hiremind-ai"
  },






  {
    slug:"smart-water-level",

    title:"Détecteur Intelligent de Niveau d'Eau",

    category:
      "IoT • Systèmes embarqués",


    shortDescription:
      "Système IoT automatisant la gestion d'une pompe à eau avec ESP32.",


    description:
      "Solution embarquée permettant de surveiller automatiquement le niveau d'un réservoir et contrôler une pompe grâce à des capteurs et une interface de supervision.",


    coverImage:
      "/images/projects/smart-water/cover.jpg",


    technologies:[
      "ESP32",
      "Arduino",
      "C++",
      "HC-SR04",
      "LCD I2C",
      "Capteurs IoT",
      "Web Dashboard"
    ],


    problem:
      "La gestion manuelle des réservoirs entraîne des pertes d'eau et nécessite une surveillance permanente.",


    solution:
      "Conception d'un système autonome basé sur ESP32 capable de détecter les niveaux critiques et piloter automatiquement une pompe.",


    results:
      "Automatisation complète du remplissage du réservoir avec affichage temps réel des données.",


    metrics:[
      {
        value:"100%",
        label:"Automatisation"
      },
      {
        value:"ESP32",
        label:"Contrôleur IoT"
      },
      {
        value:"Temps réel",
        label:"Monitoring"
      }
    ]
  },









  {
    slug:"kreatipay",

    title:"KreatiPay",

    category:
      "FinTech • Développement Web",


    shortDescription:
      "Plateforme numérique E-commerce et FinTech pour simplifier les paiements.",


    description:
      "Application web permettant aux petites entreprises de gérer leurs paiements et transactions en ligne de manière sécurisée et efficace.",


    coverImage:
      "/images/projects/kreatipay/cover.jpg",


    technologies:[
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "TailwindCSS",
    ],


    problem:
      "Les petites entreprises rencontrent des difficultés dans la gestion numérique de leurs paiements.",


    solution:
      "Création d'une plateforme web facilitant les transactions et le suivi financier.",


    results:
      "Digitalisation du processus de paiement et amélioration du suivi des opérations."
  },








];