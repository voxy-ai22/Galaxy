
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] flex flex-col items-center justify-center text-center px-4 pt-16 md:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-cyan-400 font-bold tracking-[0.2em] text-[10px] md:text-xs mb-4 md:mb-6 block uppercase"
        >
          SELAMAT DATANG DI GALAXY CREATOR
        </motion.span>
        
        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold mb-6 md:mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-200 to-gray-500 leading-[1.1]">
          GALAXY<br className="md:hidden" /> CREATOR
        </h1>
        
        <p className="text-sm md:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-12 px-4">
          Perkenalkan saya <span className="text-white font-semibold underline decoration-cyan-500/50 underline-offset-4">Fadz</span>, 
          Creator Minecraft tentang Galaxy. Kami membangun komunitas kreatif yang menjelajahi tanpa batas.
        </p>

        <div className="flex flex-col xs:flex-row items-center justify-center gap-4 px-4">
          <motion.a
            href="https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t"
            target="_blank"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full xs:w-auto px-8 py-3.5 bg-cyan-500 text-black font-bold rounded-xl md:rounded-full transition-all flex items-center justify-center gap-2 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.5)]"
          >
            Gabung Grup Galaxy
          </motion.a>
          <motion.a
            href="https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h"
            target="_blank"
            whileHover={{ scale: 1.05, y: -2, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full xs:w-auto px-8 py-3.5 glass border border-white/20 text-white font-bold rounded-xl md:rounded-full transition-all flex items-center justify-center gap-2"
          >
            Ikuti Saluran Galaxy
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll Indicator - Hidden on mobile for cleaner look */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="w-5 h-9 border-2 border-white/10 rounded-full flex justify-center p-1 opacity-50">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-1 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
