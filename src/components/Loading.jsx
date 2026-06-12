import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loading({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
    >
      <div className="glass-card p-12 flex flex-col items-center rounded-full aspect-square justify-center">
        <div className="w-16 h-16 border-4 border-white/50 border-t-white rounded-full animate-spin mb-6"></div>
        <p className="text-lg text-gray-700 font-medium tracking-wide">
          당신의 향을<br/>조향하는 중입니다...
        </p>
      </div>
    </motion.div>
  );
}
