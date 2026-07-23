import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Layout, Server, Wrench, Code2, Sparkles } from 'lucide-react';

interface SkillsProps {
  lang: 'uz' | 'en';
}

export const Skills: React.FC<SkillsProps> = ({ lang }) => {
  const { skillCategories } = portfolioData;
  const [activeTab, setActiveTab] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Server':
        return <Server className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0a0a0a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'uz' ? 'Texnologiyalar & Mahorat' : 'Tech Stack & Skills'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === 'uz' ? 'Mening Texnologik Ekotizimim' : 'My Technical Ecosystem'}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            {lang === 'uz'
              ? "Web ilovalarni g'oyadan to to'liq ishlab chiqarishgacha tayyorlashda foydalanadigan zamonaviy vositalar."
              : "Modern frameworks, libraries, and DevOps tools I use daily to build robust software."}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            {skillCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeTab === idx
                    ? 'text-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {activeTab === idx && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.5)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {getCategoryIcon(cat.iconName)}
                  <span>{cat.title[lang]}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills Display Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {skillCategories[activeTab].skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 backdrop-blur-md transition-all duration-300 group shadow-md"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-black transition-colors shadow-[0_0_10px_rgba(57,255,20,0.2)]">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-500/30">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar with glowing animation */}
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 shadow-[0_0_12px_rgba(57,255,20,0.6)]"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
