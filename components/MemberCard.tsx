
import React from 'react';
import { motion } from 'framer-motion';
import { Member, Role } from '../types';

interface MemberCardProps {
  member: Member;
}

const MemberCard: React.FC<MemberCardProps> = ({ member }) => {
  const getBorderStyles = () => {
    switch (member.role) {
      case Role.OWNER:
        return (
          <div className="absolute inset-[-4px] rounded-full z-[-1] animate-rotate-rgb bg-[conic-gradient(#ff0000,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]" />
        );
      case Role.ADMIN_1:
        return (
          <div className="absolute inset-[-4px] rounded-full z-[-1] bg-cyan-500 blur-sm opacity-70 animate-pulse" />
        );
      case Role.ADMIN_2:
        return (
          <div className="absolute inset-[-4px] rounded-full z-[-1] border-2 border-dashed border-white/50 animate-slow-spin" />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass p-8 rounded-2xl flex flex-col items-center text-center relative group overflow-visible"
    >
      <div className="relative w-32 h-32 mb-6">
        {getBorderStyles()}
        <div className="w-full h-full rounded-full overflow-hidden border-4 border-black bg-black shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-110"
          />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
      <p className={`text-sm font-semibold mb-3 px-3 py-1 rounded-full border ${
        member.role === Role.OWNER ? 'text-pink-400 border-pink-400/30 bg-pink-400/10' :
        member.role === Role.ADMIN_1 ? 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10' :
        'text-gray-400 border-gray-400/30 bg-gray-400/10'
      }`}>
        {member.role}
      </p>
      <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
    </motion.div>
  );
};

export default MemberCard;
