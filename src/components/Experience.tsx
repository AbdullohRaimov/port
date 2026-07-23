import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  lang: 'uz' | 'en';
}

export const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#0a0a0a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-widest uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{lang === 'uz' ? 'Mehnat Faoliyati' : 'Work Experience'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === 'uz' ? 'Kasbiy Tajriba va Yutuqlar' : 'Career Journey & Achievements'}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            {lang === 'uz'
              ? "Xalqaro va mahalliy IT kompaniyalarda orttirilgan amaliy tajribam."
              : 'Track record of delivering software solutions in high-paced environments.'}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-10 space-y-12 ml-4 sm:ml-auto">
          {/* Animated timeline line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-emerald-400/60 via-emerald-500/30 to-transparent"
          />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              {/* Timeline Node */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.2 + 0.2, type: 'spring', stiffness: 500 }}
                className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#0a0a0a] border-2 border-emerald-400 flex items-center justify-center group-hover:border-emerald-300 transition-all duration-300"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 group-hover:bg-teal-300 animate-pulse shadow-[0_0_12px_rgba(57,255,20,0.6)]" />
              </motion.div>

              {/* Experience Card */}
              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 backdrop-blur-xl shadow-lg hover:shadow-[0_8px_40px_rgba(57,255,20,0.1)] transition-all duration-300 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {exp.role[lang]}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                      <span className="text-gray-600">•</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 font-mono">
                        {exp.type[lang]}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">{exp.description[lang]}</p>

                <div className="space-y-2 pt-2">
                  {exp.achievements[lang].map((ach, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 + i * 0.1 }}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-3">
                  {exp.technologies.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 + i * 0.05 }}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-xs font-mono cursor-default hover:border-emerald-500/40 hover:text-emerald-400 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
