
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
        if (displayText.length < currentPhrase.length) {
          setDisplayText(currentPhrase.substring(0, displayText.length + 1));
          setTypingSpeed(50 + Math.random() * 50);
        } else {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentPhrase.substring(0, displayText.length - 1));
          setTypingSpeed(30);
        } else {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % MOTIVATIONS.length);
          setTypingSpeed(100);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex, typingSpeed]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-2xl mx-auto glass rounded-2xl overflow-hidden shadow-2xl mt-8 mb-16 border border-white/10"
    >
      <div className="bg-white/10 px-4 py-3 flex items-center space-x-2 border-b border-white/5">
        <div className="flex space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="flex-1 text-center pr-10">
          <span className="text-[10px] text-white/20 font-mono uppercase tracking-[0.2em]">vision_galaxy.sh</span>
        </div>
      </div>
      
      <div className="p-5 md:p-8 font-mono text-[11px] sm:text-xs md:text-sm min-h-[120px] bg-black/40 relative">
        <div className="flex items-start">
          <span className="text-cyan-400 mr-2 opacity-70">~</span>
          <div className="flex-1">
            <span className="text-gray-100 break-words leading-relaxed font-medium">
              {displayText}
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-1.5 h-4 bg-cyan-400 ml-1 align-middle"
              />
            </span>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-cyan-500/5 to-transparent opacity-30" />
      </div>
    </motion.div>
  );
};

export default Terminal;
