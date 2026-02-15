
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import StarBackground from './components/StarBackground';
import Hero from './components/Hero';
import Terminal from './components/Terminal';
import MemberCard from './components/MemberCard';
import { MEMBERS } from './constants';

const App: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Handle Navbar visibility based on scroll direction
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const linkVariants = {
    hover: { 
      y: -2,
      scale: 1.05,
      color: "#ffffff",
      transition: { type: "spring", stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      backgroundColor: "rgba(255, 255, 255, 0.15)",
      boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)",
      transition: { type: "spring", stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black text-white selection:bg-cyan-500/30">
      <StarBackground />

      {/* Navigation - Hides on scroll down, shows on scroll up */}
      <motion.nav 
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass border-b-0 border-white/5"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="text-xl font-bold tracking-tighter flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <img 
                src="https://i.ibb.co.com/gMYJts6g/IMG-20260215-WA0145.jpg" 
                alt="Galaxy Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">GALAXY</span>
          </motion.div>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            {['Beranda', 'Anomali', 'WhatsApp'].map((item) => (
              <motion.a
                key={item}
                href={item === 'Anomali' ? '#members' : (item === 'WhatsApp' ? 'https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h' : '#')}
                target={item === 'WhatsApp' ? '_blank' : undefined}
                variants={linkVariants}
                whileHover="hover"
                whileTap="tap"
                className="transition-colors cursor-pointer"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.a
            href="https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t"
            target="_blank"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="px-5 py-2 glass rounded-full text-sm font-semibold transition-all border border-white/10 text-cyan-400"
          >
            Join WhatsApp
          </motion.a>
        </div>
      </motion.nav>

      <main className="relative z-10 max-w-7xl mx-auto pt-24 pb-32">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          <Hero />
        </motion.div>
        
        <motion.div 
          className="px-6"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Terminal />
        </motion.div>

        <section id="members" className="px-6 mt-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-mono font-bold text-white flex items-center">
              <span className="text-pink-500 mr-4">/</span>
              Anomali Galaxy
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-pink-500 to-transparent mt-2 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {MEMBERS.map((member, index) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <motion.footer 
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="mt-40 border-t border-white/10 pt-12 px-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
            <div className="text-sm font-mono tracking-tight">
              © 2024 GALAXY CREATOR. All Space Rights Reserved.
            </div>
            <div className="flex gap-6 text-sm">
              {[
                { name: 'WhatsApp Group', url: 'https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t' },
                { name: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h' },
                { name: 'YouTube', url: '#' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  variants={linkVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className="transition-colors hover:text-white"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.footer>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />
    </div>
  );
};

export default App;
