
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOTIVATIONS } from '../constants';

const Terminal: React.FC = () => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentPhrase = MOTIVATIONS[currentPhraseIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < currentPhrase.length) {
          setDisplayText(currentPhrase.substring(0, displayText.length + 1));
          setTypingSpeed(70 + Math.random() * 50); // Random typing speed for realism
        } else {
          // Pause at the end
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(currentPhrase.substring(0, displayText.length - 1));
          setTypingSpeed(40); // Deleting is usually faster
        } else {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % MOTIVATIONS.length);
          setTypingSpeed(150);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex, typingSpeed]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto glass rounded-xl overflow-hidden shadow-2xl mt-12 mb-20 border border-white/10"
    >
      {/* Header */}
      <div className="bg-white/10 px-4 py-2 flex items-center space-x-2 border-b border-white/5">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-[0_0_8px_rgba(255,95,86,0.3)]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-[0_0_8px_rgba(255,189,46,0.3)]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-[0_0_8px_rgba(39,201,63,0.3)]" />
        </div>
        <div className="flex-1 flex justify-center pr-12">
          <span className="text-[10px] text-white/30 font-mono uppercase tracking-widest">motivation.js</span>
        </div>
      </div>
      
      {/* Body */}
      <div className="p-8 font-mono text-sm md:text-base min-h-[140px] bg-black/40 relative">
        <div className="flex items-start">
          <span className="text-cyan-400 mr-3 select-none">➜</span>
          <span className="text-pink-400 mr-3 select-none">~</span>
          <div className="flex-1">
            <span className="text-white break-words leading-relaxed">
              {displayText}
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2.5 h-5 bg-cyan-400 ml-1 align-middle"
              />
            </span>
          </div>
        </div>
        
        {/* Background glow for terminal feel */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-cyan-500/5 to-transparent opacity-50" />
      </div>

      {/* Footer Info */}
      <div className="bg-white/5 px-4 py-1.5 flex justify-between items-center border-t border-white/5">
        <span className="text-[9px] text-white/20 font-mono">UTF-8</span>
        <span className="text-[9px] text-white/20 font-mono">Row 1, Col {displayText.length + 1}</span>
      </div>
    </motion.div>
  );
};

export default Terminal;
