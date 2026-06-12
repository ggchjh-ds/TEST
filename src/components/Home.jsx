import React from 'react';
import { motion } from 'framer-motion';

export default function Home({ onStart }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
    >
      <div className="glass-card p-10 max-w-md w-full">
        <h2 className="text-xl text-gray-500 mb-2 font-light tracking-widest">MBTI TEST</h2>
        <h1 className="text-4xl font-bold text-gray-800 mb-6 drop-shadow-sm">내가 만약 향수라면?</h1>
        <p className="text-gray-600 mb-10 leading-relaxed">
          당신의 일상과 취향을 향기로 표현한다면<br />어떤 향기가 날까요?
        </p>
        <button 
          onClick={onStart}
          className="glass-button w-full py-4 rounded-full text-lg font-medium text-gray-800"
        >
          나만의 향기 찾기 🌸
        </button>
      </div>
    </motion.div>
  );
}
