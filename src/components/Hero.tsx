import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Send, Mail, Terminal, Code, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  lang: 'uz' | 'en';
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const { personal } = portfolioData;

  // Animated Roles typewriter
  const roles = {
    uz: [
      "Full-Stack Dasturchi",
      "Tizim Me'mori (Architect)",
      "React & Python Mutaxassisi",
      "Clean Code Tarafdori"
    ],
    en: [
      "Full-Stack Software Engineer",
      "Software Architect",
      "React & Python Specialist",
      "Clean Code Evangelist"
    ]
  };

  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles[lang].length);
    }, 2800);
    return () => clearInterval(interval);
  }, [lang]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const techBadges = [
    { name: 'React.js', color: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]' },
    { name: 'TypeScript', color: 'border-blue-500/40 text-blue-400 bg-blue-950/30 shadow-[0_0_10px_rgba(59,130,246,0.2)]' },
    { name: 'Node.js', color: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/30 shadow-[0_0_10px_rgba(57,255,20,0.2)]' },
    { name: 'Python', color: 'border-yellow-500/40 text-yellow-400 bg-yellow-950/30 shadow-[0_0_10px_rgba(234,179,8,0.2)]' },
    { name: 'PostgreSQL', color: 'border-indigo-500/40 text-indigo-400 bg-indigo-950/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]' },
    { name: 'Docker', color: 'border-sky-500/40 text-sky-400 bg-sky-950/30 shadow-[0_0_10px_rgba(14,165,233,0.2)]' }
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Intro text with Framer Motion */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start gap-6"
          >
            
            {/* Availability Status Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 text-xs font-semibold backdrop-blur-xl shadow-[0_0_20px_rgba(57,255,20,0.25)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span>{lang === 'uz' ? 'Loyihalar va Vakansiyalar uchun Ochiq' : 'Available for New Projects & Roles'}</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-gray-400 font-mono text-sm sm:text-base flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'uz' ? 'Salom, men' : 'Hello, I am'}</span>
              </p>
              
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-none">
                {personal.name.split(' ')[0]}{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(57,255,20,0.4)]">
                  {personal.name.split(' ')[1] || 'Raimov'}
                </span>
              </h1>

              {/* Dynamic Typewriter Role */}
              <div className="h-10 flex items-center text-xl sm:text-3xl font-bold text-gray-200">
                <span className="text-emerald-400 mr-2">&gt;</span>
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent font-mono"
                >
                  {roles[lang][roleIndex]}
                </motion.span>
                <span className="animate-pulse text-emerald-400 ml-1">|</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
              {personal.tagline[lang]} {personal.bio[lang]}
            </p>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {techBadges.map((badge, idx) => (
                <motion.span
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * idx }}
                  whileHover={{ y: -3, scale: 1.08 }}
                  className={`px-3.5 py-1.5 text-xs font-mono rounded-xl border ${badge.color} transition-all duration-300 backdrop-blur-md cursor-default`}
                >
                  {badge.name}
                </motion.span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 hover:from-emerald-300 hover:to-cyan-200 transition-all duration-300 shadow-[0_0_30px_rgba(57,255,20,0.45)] hover:shadow-[0_0_45px_rgba(57,255,20,0.7)]"
              >
                <span>{lang === 'uz' ? 'Loyihalarni Ko\'rish' : 'Explore Projects'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-emerald-400/50 transition-all duration-300 backdrop-blur-xl shadow-lg"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'uz' ? 'Bog\'lanish' : 'Contact Me'}</span>
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                {lang === 'uz' ? 'Ijtimoiy tarmoqlar:' : 'Connect:'}
              </span>
              <div className="flex items-center gap-3">
                <motion.a
                  whileHover={{ y: -3, scale: 1.1 }}
                  href={personal.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/40 transition-all shadow-md"
                  aria-label="Telegram"
                >
                  <Send className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.1 }}
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/40 transition-all shadow-md"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.1 }}
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/40 transition-all shadow-md"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Code Window & Visual Interactive Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Outer Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/40 via-teal-500/30 to-cyan-500/40 blur-2xl opacity-80 animate-pulse" />
              
              {/* Code Snippet Window Card */}
              <div className="relative rounded-3xl bg-[#0e1117]/90 border border-emerald-500/30 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                
                {/* Window Bar */}
                <div className="px-5 py-3.5 bg-[#161b22]/90 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors" />
                  </div>
                  <div className="text-xs font-mono text-gray-400 flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    <Code className="w-3.5 h-3.5 text-emerald-400" />
                    <span>abdulloh-raimov.ts</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="text-gray-400 hover:text-emerald-400 transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Code Body */}
                <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-gray-300 space-y-2 overflow-x-auto">
                  <p className="text-purple-400">
                    <span className="text-red-400">export const</span> engineer = {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-cyan-300">name</span>: <span className="text-emerald-300">'{personal.name}'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-cyan-300">title</span>: <span className="text-emerald-300">'Full-Stack Software Engineer'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-cyan-300">stack</span>: [
                  </p>
                  <p className="pl-8 text-amber-300">
                    'React.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-cyan-300">contact</span>: {'{'}
                  </p>
                  <p className="pl-8 text-emerald-300">
                    telegram: <span className="text-cyan-300">'@RaimovAbdulloh'</span>,
                  </p>
                  <p className="pl-8 text-emerald-300">
                    phone: <span className="text-cyan-300">'+998 94 318 1600'</span>
                  </p>
                  <p className="pl-4">{'}'},</p>
                  <p className="pl-4">
                    <span className="text-cyan-300">status</span>: <span className="text-emerald-400 font-bold">'Building Production Apps 🚀'</span>
                  </p>
                  <p className="text-purple-400">{'}'};</p>
                  
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 100% Tested & Clean Architecture
                    </span>
                    <span className="text-gray-500 font-mono">TypeScript v5.6</span>
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 bg-[#0f172a]/95 backdrop-blur-xl border border-emerald-500/40 p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-3.5"
              >
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">25+ Loyiha</div>
                  <div className="text-xs text-gray-400">Production Ready Apps</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
