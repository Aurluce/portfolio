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
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white group-hover:text-blue-500 transition-colors truncate">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1 line-clamp-1">
                {project.category}
              </p>
            </div>
            <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2">
              →
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-800 rounded text-[9px] sm:text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[9px] sm:text-xs text-gray-500">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};