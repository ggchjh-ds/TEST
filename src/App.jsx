import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Home from './components/Home';
import Question from './components/Question';
import Loading from './components/Loading';
import Result from './components/Result';

export default function App() {
  const [stage, setStage] = useState('home'); // home, question, loading, result
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleStart = () => {
    setStage('question');
    setStep(0);
    setAnswers([]);
  };

  const handleAnswer = (value) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (step < 11) {
      setStep(step + 1);
    } else {
      setStage('loading');
    }
  };

  const handleLoadingComplete = () => {
    setStage('result');
  };

  const calculateMBTI = () => {
    if (answers.length !== 12) return 'INFP';
    const counts = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
    answers.forEach(a => counts[a]++);
    
    const eOrI = counts.E > counts.I ? 'E' : 'I';
    const sOrN = counts.S > counts.N ? 'S' : 'N';
    const tOrF = counts.T > counts.F ? 'T' : 'F';
    const jOrP = counts.J > counts.P ? 'J' : 'P';
    
    return eOrI + sOrN + tOrF + jOrP;
  };

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {stage === 'home' && <Home key="home" onStart={handleStart} />}
        {stage === 'question' && <Question key="question" step={step} onAnswer={handleAnswer} />}
        {stage === 'loading' && <Loading key="loading" onComplete={handleLoadingComplete} />}
        {stage === 'result' && <Result key="result" mbti={calculateMBTI()} onReset={handleStart} />}
      </AnimatePresence>
    </div>
  );
}
