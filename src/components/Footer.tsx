import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Send, Heart } from 'lucide-react';

interface FooterProps {
  lang: 'uz' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-[#050609] border-t border-white/10 relative overflow-hidden">
      {/* Animated Top Border Glow Line */}
      <motion.div
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent bg-[length:200%_100%]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-400 to-teal-300 flex items-center justify-center font-bold text-black text-sm shadow-[0_0_15px_rgba(57,255,20,0.4)]"
            >
              A
            </motion.div>
            <span className="font-bold text-white tracking-wider">
              {personal.name}<span className="text-emerald-400">.dev</span>
            </span>
            <span className="text-xs text-gray-500 font-mono hidden sm:inline">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ y: -3, scale: 1.15 }}
              href={personal.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-950/40 border border-transparent hover:border-emerald-500/30 transition-all"
              aria-label="Telegram"
            >
              <Send className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.15 }}
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-950/40 border border-transparent hover:border-emerald-500/30 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.15 }}
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-950/40 border border-transparent hover:border-emerald-500/30 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>

            <motion.button
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-400 hover:text-black transition-all ml-2 shadow-[0_0_15px_rgba(57,255,20,0.2)]"
              title="Yuqoriga qaytish / Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>

        </div>

        <div className="mt-8 text-center text-xs text-gray-500 flex items-center justify-center gap-1 font-mono">
          <span>{lang === 'uz' ? 'Mehr bilan barpo etildi' : 'Crafted with passion using React & Tailwind'}</span>
          <motion.div
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400 inline" />
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
