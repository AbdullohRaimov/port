import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Sparkles, SendHorizontal } from 'lucide-react';

interface ContactProps {
  lang: 'uz' | 'en';
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const { personal } = portfolioData;

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#07090e]/80">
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
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{lang === 'uz' ? 'Aloqa va Muloqot' : 'Get In Touch'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === 'uz' ? 'Birgalikda Loyiha Yaratamiz' : "Let's Work Together"}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            {lang === 'uz'
              ? "Yangi g'oyangiz bor-mi yoki dasturchi qidiryapsizmi? Menga xabar qoldiring!"
              : 'Have a product idea or looking to hire a full-stack developer? Drop a message below.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Telegram Card */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-teal-950/30 to-cyan-950/40 border border-emerald-500/40 backdrop-blur-xl relative overflow-hidden group shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    {lang === 'uz' ? 'Jonli Muloqot' : 'Direct Chat'}
                  </div>
                  <div className="text-xl font-bold text-white">Telegram</div>
                  <div className="text-sm text-gray-300">@{personal.telegram.split('/').pop()}</div>
                </div>
                <motion.a
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  whileTap={{ scale: 0.95 }}
                  href={personal.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-emerald-400 text-black hover:scale-110 transition-transform shadow-[0_0_25px_rgba(57,255,20,0.6)]"
                >
                  <Send className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 backdrop-blur-xl transition-all duration-300 flex items-center justify-between group shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-black transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-500 uppercase">Email</div>
                  <div className="text-sm sm:text-base font-semibold text-white">{personal.email}</div>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleCopy(personal.email, 'email')}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 transition-colors"
                title="Nusxalash / Copy"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </motion.button>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 backdrop-blur-xl transition-all duration-300 flex items-center justify-between group shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-black transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-500 uppercase">{lang === 'uz' ? 'Telefon' : 'Phone'}</div>
                  <div className="text-sm sm:text-base font-semibold text-white">{personal.phone}</div>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleCopy(personal.phone, 'phone')}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 transition-colors"
                title="Nusxalash / Copy"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </motion.button>
            </motion.div>

            {/* Location Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl flex items-center gap-4 shadow-md"
            >
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-gray-500 uppercase">{lang === 'uz' ? 'Manzil' : 'Location'}</div>
                <div className="text-sm sm:text-base font-semibold text-white">{personal.location}</div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0e1117]/90 border border-white/10 hover:border-emerald-500/30 backdrop-blur-2xl shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="py-12 text-center space-y-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                      className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(57,255,20,0.5)]"
                    >
                      <Sparkles className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white">
                      {lang === 'uz' ? 'Xabaringiz Qabul Qilindi!' : 'Message Sent Successfully!'}
                    </h3>
                    <p className="text-gray-400 text-sm max-w-md mx-auto">
                      {lang === 'uz'
                        ? "Rahmat! Tez orada siz bilan bog'lanaman."
                        : 'Thank you for reaching out! I will respond to your email shortly.'}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                          {lang === 'uz' ? 'Ismingiz' : 'Your Name'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={lang === 'uz' ? 'Masalan: Ali Valiyev' : 'e.g. John Doe'}
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                          {lang === 'uz' ? 'Email Manzilingiz' : 'Email Address'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="example@mail.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                        {lang === 'uz' ? 'Xabar / Loyiha haqida' : 'Message Details'}
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={
                          lang === 'uz'
                            ? "Loyihangiz, maqsadlaringiz yoki takliflaringizni yozing..."
                            : 'Describe your project requirements or work opportunities...'
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-sm resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 rounded-xl font-semibold text-sm text-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 hover:from-emerald-300 hover:to-cyan-200 transition-all duration-300 shadow-[0_0_25px_rgba(57,255,20,0.4)] hover:shadow-[0_0_35px_rgba(57,255,20,0.7)] flex items-center justify-center gap-2"
                    >
                      <span>{lang === 'uz' ? 'Xabarni Yuborish' : 'Send Message'}</span>
                      <SendHorizontal className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
