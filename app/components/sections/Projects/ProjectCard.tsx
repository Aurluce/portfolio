'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Project } from '@/app/lib/data/projects';

export const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl sm:rounded-2xl overflow-hidden h-full"
    >
      <Link href={`/projects/${project.slug}`}>
        <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10" />
          <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <span className="text-4xl sm:text-5xl md:text-6xl opacity-30">🚀</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 md:p-6 space-y-2 sm:space-y-3 md:space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white group-hover:text-blue-500 transition-colors line-clamp-2">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-blue-400 mt-1.5 font-medium">
                {project.category}
              </p>
            </div>
            <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[10px] sm:text-xs text-blue-300 hover:bg-blue-500/20 transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-[10px] sm:text-xs text-gray-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};