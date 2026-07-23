import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ShieldCheck, Zap, Layout, Target } from 'lucide-react';

interface AboutProps {
  lang: 'uz' | 'en';
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const { stats, personal } = portfolioData;

  const coreValues = [
    {
      icon: ShieldCheck,
      title: { uz: "Clean Architecture & Xavfsizlik", en: "Clean Architecture & Security" },
      description: {
        uz: "Tizim me'morchiligini toza, modulli va kelajakda kengaytirishga qulay tarzda loyihalayman.",
        en: "Designing clean, scalable, and maintainable systems adhering to industry security best practices."
      }
    },
    {
      icon: Zap,
      title: { uz: "Yuqori Unumdorlik (Performance)", en: "High Performance & Speed" },
      description: {
        uz: "Sayt va ilovalarning yuklanish tezligini maksimal darajada optimallashtiraman (Lighthouse 95+).",
        en: "Optimizing web apps for lightning-fast speeds, responsive UI render, and 95+ Lighthouse scores."
      }
    },
    {
      icon: Layout,
      title: { uz: "Zamonaviy UI/UX Dizayn", en: "Modern UI/UX Experience" },
      description: {
        uz: "Foydalanuvchiga zavq bag'ishlaydigan interaktiv, qulay va responsiv interfeyslarni barpo etaman.",
        en: "Building intuitive, mobile-responsive, and visually stunning digital products users love."
      }
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#07090e]/80">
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
            <Target className="w-3.5 h-3.5" />
            <span>{lang === 'uz' ? 'Men Haqimda' : 'About Me'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === 'uz' ? 'G\'oyalardan Mukammal Dasturiy Yechimlargacha' : 'From Ideas to Scalable Software Products'}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            {lang === 'uz'
              ? `${personal.name} — har bir loyihada unumdorlik, xavfsizlik va mukammal foydalanuvchi tajribasiga ustuvorlik beraman.`
              : 'Dedicated to writing robust, elegant code and building web apps that scale effortlessly.'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 backdrop-blur-xl transition-all duration-300 group shadow-lg"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-400 mt-2">
                {stat.label[lang]}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative p-8 rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/10 hover:border-emerald-500/40 transition-all duration-500 group shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 group-hover:bg-emerald-400 group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.2)]">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {val.title[lang]}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {val.description[lang]}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
