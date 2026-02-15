
import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import StarBackground from './components/StarBackground';
import Hero from './components/Hero';
import Terminal from './components/Terminal';
import MemberCard from './components/MemberCard';
import { MEMBERS } from './constants';

const App: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Sembunyikan navbar saat scroll ke bawah, munculkan saat scroll ke atas
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      setIsMenuOpen(false); // Otomatis tutup menu mobile saat scroll
    } else {
      setHidden(false);
    }
  });

  const menuItems = [
    { name: 'Beranda', href: '#' },
    { name: 'Anomali', href: '#members' },
    { name: 'Saluran', href: 'https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h' }
  ];

  // Pastikan initial state tidak terlalu "tersembunyi" untuk fallback
  const sectionVariants = {
    hidden: { opacity: 0.01, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-black text-white selection:bg-cyan-500/30">
      <StarBackground />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: 0 }}
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-6 py-4 glass border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            whileTap={{ scale: 0.95 }}
            className="text-lg md:text-xl font-bold tracking-tighter flex items-center gap-2 md:gap-3 cursor-pointer"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-white/20">
              <img 
                src="https://i.ibb.co.com/gMYJts6g/IMG-20260215-WA0145.jpg" 
                alt="Galaxy Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">GALAXY</span>
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block px-4 md:px-5 py-2 glass rounded-full text-xs md:text-sm font-semibold border border-white/10 text-cyan-400"
            >
              Join WhatsApp
            </motion.a>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`h-0.5 w-full bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`h-0.5 w-full bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`h-0.5 w-full bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-gray-300 hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t"
                  target="_blank"
                  className="py-3 text-center rounded-xl bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30"
                >
                  Join WhatsApp Group
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <main className="relative z-10 max-w-7xl mx-auto pt-20 pb-20">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Hero />
        </motion.div>
        
        <div className="px-4 md:px-6">
          <Terminal />
        </div>

        <section id="members" className="px-4 md:px-6 mt-20 md:mt-32">
          <motion.div
            initial={{ opacity: 0.01, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-16"
          >
            <h2 className="text-2xl md:text-4xl font-mono font-bold text-white flex items-center">
              <span className="text-pink-500 mr-3 md:mr-4">/</span>
              Anomali Galaxy
            </h2>
            <div className="h-1 w-16 md:w-24 bg-gradient-to-r from-pink-500 to-transparent mt-2 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-12">
            {MEMBERS.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 md:mt-48 border-t border-white/10 pt-10 pb-10 px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
            <div className="text-xs md:text-sm font-mono text-center md:text-left">
              © 2024 GALAXY CREATOR.<br className="md:hidden" /> All Space Rights Reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm">
              {[
                { name: 'WhatsApp Group', url: 'https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t' },
                { name: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" />
    </div>
  );
};

export default App;
