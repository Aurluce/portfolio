import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Code, ExternalLink } from 'lucide-react';
import { projects } from '@/app/lib/data/projects';

// Générer les pages statiques pour chaque projet
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Métadonnées dynamiques
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) {
    return {
      title: 'Projet non trouvé',
    };
  }

  return {
    title: `${project.title} | Archile Feudjio`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="pt-20 min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Bouton retour */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 sm:mb-8 group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Retour aux projets
        </Link>

        {/* En-tête du projet */}
        <div className="space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-300 to-purple-400 text-transparent bg-clip-text">
            {project.title}
          </h1>
          <p className="text-sm text-gray-400">{project.category}</p>
        </div>

        {/* Image de couverture */}
        <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden border border-gray-800 my-6 sm:my-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
          <span className="text-6xl sm:text-7xl md:text-8xl opacity-30">🚀</span>
          Si vous avez une vraie image, décommentez ceci :
          <Image
            src={project.coverImage}
            fill
            alt={project.title}
            className="object-cover"
          />
         
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">
          {project.description}
        </p>

        {/* Problème, Solution, Résultats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6">
            <h3 className="text-xs sm:text-sm text-gray-500 mb-2">📌 Problème</h3>
            <p className="text-xs sm:text-sm text-gray-300">{project.problem}</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6">
            <h3 className="text-xs sm:text-sm text-gray-500 mb-2">💡 Solution</h3>
            <p className="text-xs sm:text-sm text-gray-300">{project.solution}</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6">
            <h3 className="text-xs sm:text-sm text-gray-500 mb-2">📊 Résultats</h3>
            <p className="text-xs sm:text-sm text-gray-300">{project.results}</p>
          </div>
        </div>

        {/* Métriques */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 text-center"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-500">
                  {metric.value}
                </div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Technologies */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-sm font-medium text-gray-400 mb-3">🛠️ Technologies utilisées</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-800 rounded-lg text-xs sm:text-sm text-gray-300 border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Liens */}
        <div className="flex flex-wrap gap-3 sm:gap-4 pt-4 border-t border-gray-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-800 rounded-xl text-xs sm:text-sm text-gray-300 hover:bg-gray-700 transition-colors"
            >
              <Code className="w-4 h-4" />
              Voir sur GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 rounded-xl text-xs sm:text-sm text-white hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Voir le site
            </a>
          )}
        </div>
      </div>
    </main>
  );
}