import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Send } from 'lucide-react';

interface NavbarProps {
  lang: 'uz' | 'en';
  setLang: (lang: 'uz' | 'en') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', id: 'home', label: { uz: 'Bosh sahifa', en: 'Home' } },
    { href: '#about', id: 'about', label: { uz: 'Haqida', en: 'About' } },
    { href: '#skills', id: 'skills', label: { uz: "Ko'nikmalar", en: 'Skills' } },
    { href: '#projects', id: 'projects', label: { uz: 'Loyihalar', en: 'Projects' } },
    { href: '#experience', id: 'experience', label: { uz: 'Tajriba', en: 'Experience' } },
    { href: '#contact', id: 'contact', label: { uz: 'Aloqa', en: 'Contact' } },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/70 backdrop-blur-2xl border-b border-emerald-500/15 shadow-[0_4px_40px_rgba(0,0,0,0.6)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-400 flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(57,255,20,0.5)]"
            >
              A
            </motion.div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-wider text-white group-hover:text-emerald-400 transition-colors duration-300">
                ABDULLOH<span className="text-emerald-400">.DEV</span>
              </span>
              <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
                Full-Stack Architecture
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-0.5 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.06] px-2 py-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm font-medium transition-colors rounded-full ${
                  activeSection === link.id ? 'text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {activeSection === link.id && (
                  <motion.div
                    layoutId="navActive"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full shadow-[0_0_15px_rgba(57,255,20,0.4)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label[lang]}</span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLang(lang === 'uz' ? 'en' : 'uz')}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all text-xs font-semibold"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider">{lang === 'uz' ? 'UZ 🇺🇿' : 'EN 🇬🇧'}</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-xs text-black bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_20px_rgba(57,255,20,0.4)] animate-pulse-glow"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'uz' ? "Bog'lanish" : "Let's Talk"}</span>
            </motion.a>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLang(lang === 'uz' ? 'en' : 'uz')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 text-xs font-semibold"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="uppercase">{lang}</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9, rotate: 90 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border-b border-emerald-500/20 px-6 overflow-hidden"
          >
            <div className="flex flex-col gap-3 py-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium py-2 transition-colors ${
                    activeSection === link.id ? 'text-emerald-400' : 'text-gray-200 hover:text-emerald-400'
                  }`}
                >
                  {link.label[lang]}
                </motion.a>
              ))}
              <div className="pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center block py-3 rounded-xl font-semibold text-sm text-black bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_20px_rgba(57,255,20,0.4)]"
                >
                  {lang === 'uz' ? "Bog'lanish" : "Let's Talk"}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
