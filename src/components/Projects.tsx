import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, type Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ExternalLink, Github, FolderGit2, Eye, ArrowRight } from 'lucide-react';

interface ProjectsProps {
  lang: 'uz' | 'en';
}

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'frontend' | 'backend'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter((p) => filter === 'all' || p.category === filter);

  const filterButtons = [
    { key: 'all', label: { uz: 'Barchasi', en: 'All Projects' } },
    { key: 'fullstack', label: { uz: 'Full-Stack', en: 'Full-Stack' } },
    { key: 'frontend', label: { uz: 'Frontend', en: 'Frontend' } },
    { key: 'backend', label: { uz: 'Backend & AI', en: 'Backend & AI' } },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
    }),
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.25 } }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#07090e]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-widest uppercase">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{lang === 'uz' ? 'Mening Loyihalarim' : 'Featured Portfolio'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === 'uz' ? 'Sara Ishlar va Real Ilovalar' : 'Featured Works & Real-world Apps'}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            {lang === 'uz'
              ? "Mijozlar va shaxsiy g'oyalar uchun yaratilgan innovatsion web loyihalar."
              : "Explore selected web apps, SaaS dashboards, and full-stack digital solutions."}
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key as any)}
                className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  filter === btn.key ? 'text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter === btn.key && (
                  <motion.div
                    layoutId="projectFilter"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.5)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{btn.label[lang]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -10, rotateX: 2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative rounded-3xl bg-[#0e1117]/90 border border-white/10 hover:border-emerald-500/40 overflow-hidden flex flex-col shadow-xl hover:shadow-[0_10px_50px_rgba(57,255,20,0.15)] backdrop-blur-md"
                style={{ perspective: '1000px' }}
              >
                {/* Thumbnail */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-900">
                  <motion.img
                    src={project.image}
                    alt={project.title[lang]}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1117] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/60 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                      {project.categoryLabel[lang]}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedProject(project)}
                      className="p-3.5 rounded-full bg-emerald-400 text-black font-semibold shadow-[0_0_25px_rgba(57,255,20,0.7)]"
                    >
                      <Eye className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3
                      onClick={() => setSelectedProject(project)}
                      className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors cursor-pointer"
                    >
                      {project.title[lang]}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                      {project.description[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-[11px] font-mono">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-400 text-[11px] font-mono">+{project.tags.length - 4}</span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <motion.button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 group/btn"
                      whileHover={{ x: 3 }}
                    >
                      <span>{lang === 'uz' ? 'Batafsil' : 'View Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                    <div className="flex items-center gap-3">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
                        <Github className="w-4 h-4" />
                      </a>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-emerald-400 transition-colors" aria-label="Live Demo">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} lang={lang} />
    </section>
  );
};
