
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-cyan-400 font-semibold tracking-widest text-sm mb-4 block uppercase">
          SELAMAT DATANG DI GALAXY CREATOR
        </span>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-300 to-gray-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          GALAXY CREATOR
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Perkenalkan saya <span className="text-white font-semibold">Fadz</span>, 
          Creator Minecraft tentang Galaxy. Kami membangun komunitas kreatif yang menjelajahi tanpa batas.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="https://chat.whatsapp.com/HSKefxoBDoOGJEZBKXXyBf?mode=gi_t"
            target="_blank"
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(34, 211, 238, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-full transition-all flex items-center gap-2"
          >
            Gabung Grup Galaxy
          </motion.a>
          <motion.a
            href="https://whatsapp.com/channel/0029VasomJH6BIEpfx8CB71h"
            target="_blank"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 glass border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
          >
            Ikuti Saluran Galaxy
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
