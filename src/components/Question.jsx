import React from 'react';
import { motion } from 'framer-motion';
import { questions } from '../data/questions';

export default function Question({ step, onAnswer }) {
  const currentQ = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  return (
    <motion.div 
      key={step}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 max-w-lg mx-auto w-full"
    >
      {/* Progress Bar */}
      <div className="w-full bg-white/30 rounded-full h-2.5 mb-10 overflow-hidden">
        <div className="bg-white/80 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="text-center mb-10 w-full">
        <span className="text-sm font-medium text-gray-500 mb-3 block">Q {step + 1} / {questions.length}</span>
        <h2 className="text-2xl font-semibold text-gray-800 break-keep">{currentQ.text}</h2>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => onAnswer(opt.value)}
            className="glass-button p-5 rounded-2xl text-left text-gray-700 hover:text-gray-900 leading-relaxed text-lg"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
