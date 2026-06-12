import React from 'react';
import { motion } from 'framer-motion';
import { results } from '../data/results';
import { Share2, Copy, RotateCcw } from 'lucide-react';

export default function Result({ mbti, onReset }) {
  const resultData = results[mbti] || results['INFP']; // fallback

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('링크가 복사되었습니다!');
  };

  const handleKakaoShare = () => {
    alert('카카오톡 공유하기 기능은 개발 환경에서 임시 UI로 제공됩니다.');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center min-h-screen p-6 py-12 max-w-md mx-auto w-full"
    >
      <div className={`glass-card w-full overflow-hidden flex flex-col items-center p-8 ${resultData.color} bg-opacity-30`}>
        <div className="text-sm font-semibold tracking-widest text-gray-500 mb-2">당신의 향수 타입</div>
        <div className="text-4xl font-bold text-gray-800 mb-6 text-center break-keep">{resultData.name}</div>
        
        {/* Placeholder for Perfume Image */}
        <div className="w-48 h-48 rounded-full bg-white/50 shadow-inner flex items-center justify-center mb-8 border border-white/60">
          <span className="text-4xl">✨</span>
        </div>

        <p className="text-gray-700 text-center leading-relaxed text-lg mb-4">
          {resultData.desc}
        </p>
        <div className="text-sm text-gray-500 bg-white/40 px-4 py-2 rounded-full mb-4 font-mono">
          Type: {mbti}
        </div>
      </div>

      <div className="w-full flex gap-3 mt-6">
        <button 
          onClick={handleKakaoShare}
          className="flex-1 bg-[#FEE500] hover:bg-[#F4DC00] text-[#000000] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          <Share2 size={20} />
          카카오톡 공유
        </button>
        <button 
          onClick={handleCopyLink}
          className="glass-button p-4 rounded-2xl flex items-center justify-center"
          aria-label="링크 복사"
        >
          <Copy size={24} className="text-gray-700" />
        </button>
      </div>

      <button 
        onClick={onReset}
        className="mt-6 text-gray-500 hover:text-gray-800 flex items-center gap-2 underline underline-offset-4"
      >
        <RotateCcw size={18} />
        테스트 다시하기
      </button>
    </motion.div>
  );
}
