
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
          <div className="absolute inset-[-4px] rounded-full z-[-1] animate-rotate-rgb bg-[conic-gradient(#ff0000,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)] blur-[1px]" />
        );
      case Role.ADMIN_1:
        return (
          <div className="absolute inset-[-4px] rounded-full z-[-1] bg-cyan-500/80 blur-[6px] animate-pulse" />
        );
      case Role.ADMIN_2:
        return (
          <div className="absolute inset-[-4px] rounded-full z-[-1] border-2 border-dashed border-white/40 animate-slow-spin" />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="glass p-6 md:p-8 rounded-2xl flex flex-col items-center text-center relative group overflow-visible"
    >
      <div className="relative w-28 h-28 md:w-32 md:h-32 mb-6">
        {getBorderStyles()}
        <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-black bg-gray-900 shadow-xl">
          <img
            src={member.avatar}
            alt={member.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>
      
      <h3 className="text-lg md:text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{member.name}</h3>
      
      <div className={`text-[10px] md:text-xs font-bold mb-4 px-4 py-1 rounded-full border tracking-wider uppercase ${
        member.role === Role.OWNER ? 'text-pink-400 border-pink-400/30 bg-pink-400/10' :
        member.role === Role.ADMIN_1 ? 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10' :
        'text-gray-400 border-gray-400/30 bg-gray-400/10'
      }`}>
        {member.role}
      </div>
      
      <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-[200px] font-medium italic opacity-80">
        "{member.description}"
      </p>

      {/* Decorative Glow on Hover */}
      <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/[0.03] transition-colors rounded-2xl pointer-events-none" />
    </motion.div>
  );
};

export default MemberCard;
