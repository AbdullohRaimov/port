import React from 'react';
import type { Project } from '../data/portfolioData';
import { X, ExternalLink, Github, CheckCircle2, Layers, Tag } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  lang: 'uz' | 'en';
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, lang }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0e1117] border border-emerald-500/30 text-white shadow-2xl custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/50 border border-white/20 text-gray-300 hover:text-white hover:bg-emerald-500 hover:text-black transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title[lang]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1117] via-[#0e1117]/60 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-2">
                {project.categoryLabel[lang]}
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                {project.title[lang]}
              </h3>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>{lang === 'uz' ? 'Loyiha Haqida' : 'Project Overview'}</span>
            </h4>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              {project.longDescription[lang]}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{lang === 'uz' ? 'Asosiy Funksiyalar' : 'Key Features'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features[lang].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              <span>{lang === 'uz' ? 'Ishlatilgan Texnologiyalar' : 'Technologies Used'}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action Links */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-end gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs text-white bg-white/5 border border-white/15 hover:bg-white/10 hover:border-emerald-400/50 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Code</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs text-black bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition-all shadow-[0_0_20px_rgba(57,255,20,0.4)]"
            >
              <span>{lang === 'uz' ? 'Jonli Saytni Ko\'rish' : 'Live Preview'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
