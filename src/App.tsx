/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  Settings, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  Trophy,
  Star,
  BrainCircuit,
  Keyboard,
  Puzzle
} from 'lucide-react';
import { wordData, Word } from './data/words';
import { generateSentences } from './services/gemini';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Mode = 'home' | 'study' | 'practice_spelling' | 'practice_fill' | 'practice_scramble' | 'mistakes';

export default function App() {
  const [mode, setMode] = useState<Mode>('home');
  const [selectedUnit, setSelectedUnit] = useState<string | 'All'>('All');
  const [words, setWords] = useState<Word[]>(wordData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mistakeWords, setMistakeWords] = useState<Word[]>(() => {
    const saved = localStorage.getItem('mistakeWords');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist mistakes
  useEffect(() => {
    localStorage.setItem('mistakeWords', JSON.stringify(mistakeWords));
  }, [mistakeWords]);

  const filteredWords = useMemo(() => {
    const list = selectedUnit === 'All' ? words : words.filter(w => w.unit === selectedUnit);
    return [...list].sort(() => Math.random() - 0.5);
  }, [selectedUnit, words]);

  const currentWord = filteredWords[currentIndex];

  // Fetch sentences on mount
  useEffect(() => {
    const fetchSentences = async () => {
      setIsLoading(true);
      const wordsToFetch = words.filter(w => !w.sentence).map(w => w.word);
      if (wordsToFetch.length > 0) {
        const sentences = await generateSentences(wordsToFetch);
        setWords(prev => prev.map(w => ({
          ...w,
          sentence: sentences[w.word] || w.sentence || `This is a ${w.word}.`
        })));
      }
      setIsLoading(false);
    };
    fetchSentences();
  }, []);

  const handleNext = () => {
    setFeedback(null);
    setUserInput('');
    if (currentIndex < filteredWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setMode('home');
      setCurrentIndex(0);
    }
  };

  const checkAnswer = (answer: string) => {
    if (answer.toLowerCase().trim() === currentWord.word.toLowerCase()) {
      setFeedback('correct');
      setScore(s => s + 10);
      setTimeout(handleNext, 1500);
    } else {
      setFeedback('wrong');
      // Add to mistakes if not already there
      setMistakeWords(prev => {
        if (prev.some(w => w.word === currentWord.word)) return prev;
        return [...prev, currentWord];
      });
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const units = ['All', ...Array.from(new Set(wordData.map(w => w.unit)))];

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2D3436] font-sans selection:bg-yellow-200">
      {/* Header */}
      <header className="p-6 flex justify-between items-center max-w-4xl mx-auto">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setMode('home')}
        >
          <div className="bg-yellow-400 p-2 rounded-xl shadow-sm group-hover:rotate-6 transition-transform">
            <BookOpen className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1A1A1A]">趣背单词</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 flex items-center gap-2">
            <Star className="text-yellow-500 fill-yellow-500" size={18} />
            <span className="font-bold text-lg">{score}</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {mode === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <section className="text-center space-y-4 py-12">
                <h2 className="text-4xl font-black text-[#1A1A1A] leading-tight">
                  让背单词变得<br />
                  <span className="text-yellow-500 underline decoration-wavy decoration-2 underline-offset-8">更有趣</span>
                </h2>
                <p className="text-gray-500 max-w-md mx-auto">
                  根据你的教材同步练习，包含拼写、填空和组合等多种模式。
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ModeCard 
                  title="单词拼写" 
                  desc="直接拼写出对应的单词" 
                  icon={<Keyboard className="text-blue-500" />}
                  onClick={() => setMode('practice_spelling')}
                  color="bg-blue-50"
                />
                <ModeCard 
                  title="填空练习" 
                  desc="在句子中填入正确的单词" 
                  icon={<BrainCircuit className="text-purple-500" />}
                  onClick={() => setMode('practice_fill')}
                  color="bg-purple-50"
                />
                <ModeCard 
                  title="组合拼写" 
                  desc="将乱序的字母组合成单词" 
                  icon={<Puzzle className="text-orange-500" />}
                  onClick={() => setMode('practice_scramble')}
                  color="bg-orange-50"
                />
                <ModeCard 
                  title="浏览单词" 
                  desc="查看所有单词及其例句" 
                  icon={<BookOpen className="text-green-500" />}
                  onClick={() => setMode('study')}
                  color="bg-green-50"
                />
                <ModeCard 
                  title="错题集" 
                  desc={`复习你拼错的 ${mistakeWords.length} 个单词`} 
                  icon={<XCircle className="text-red-500" />}
                  onClick={() => setMode('mistakes')}
                  color="bg-red-50"
                />
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">选择单元</h3>
                <div className="flex flex-wrap gap-2">
                  {units.map(u => (
                    <button
                      key={u}
                      onClick={() => setSelectedUnit(u)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all",
                        selectedUnit === u 
                          ? "bg-[#1A1A1A] text-white shadow-lg scale-105" 
                          : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                      )}
                    >
                      {u === 'All' ? '全部' : u}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'mistakes' && (
            <motion.div 
              key="mistakes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <button 
                  onClick={() => setMode('home')}
                  className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A1A] transition-colors"
                >
                  <ChevronLeft size={20} /> 返回首页
                </button>
                {mistakeWords.length > 0 && (
                  <button 
                    onClick={() => {
                      if (confirm('确定要清空错题集吗？')) {
                        setMistakeWords([]);
                      }
                    }}
                    className="text-sm text-red-500 hover:text-red-700 font-medium"
                  >
                    清空错题集
                  </button>
                )}
              </div>
              
              {mistakeWords.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                  <Trophy className="mx-auto text-yellow-400 mb-4" size={48} />
                  <h3 className="text-xl font-bold text-gray-800">太棒了！</h3>
                  <p className="text-gray-500">你目前没有错题，继续保持哦！</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mistakeWords.map((w, i) => (
                    <motion.div 
                      key={w.word}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white p-6 rounded-3xl shadow-sm border border-red-100 space-y-3 relative group"
                    >
                      <button 
                        onClick={() => setMistakeWords(prev => prev.filter(item => item.word !== w.word))}
                        className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <XCircle size={18} />
                      </button>
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-bold text-[#1A1A1A]">{w.word}</h3>
                        <span className="text-xs font-bold px-2 py-1 bg-gray-100 rounded-md text-gray-400">{w.unit}</span>
                      </div>
                      <p className="text-lg text-red-600 font-medium">{w.translation}</p>
                      <div className="pt-2 border-t border-gray-50">
                        <p className="text-sm text-gray-500 italic">"{w.sentence}"</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {mode === 'study' && (
            <motion.div 
              key="study"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <button 
                onClick={() => setMode('home')}
                className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A1A] transition-colors"
              >
                <ChevronLeft size={20} /> 返回首页
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredWords.map((w, i) => (
                  <motion.div 
                    key={w.word}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold text-[#1A1A1A]">{w.word}</h3>
                      <span className="text-xs font-bold px-2 py-1 bg-gray-100 rounded-md text-gray-400">{w.unit}</span>
                    </div>
                    <p className="text-lg text-yellow-600 font-medium">{w.translation}</p>
                    <div className="pt-2 border-t border-gray-50">
                      <p className="text-sm text-gray-500 italic">"{w.sentence}"</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {mode.startsWith('practice') && (
            <motion.div 
              key="practice"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto space-y-8"
            >
              <div className="flex justify-between items-center">
                <button 
                  onClick={() => setMode('home')}
                  className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A1A]"
                >
                  <ChevronLeft size={20} /> 退出练习
                </button>
                <div className="text-sm font-bold text-gray-400">
                  进度: {currentIndex + 1} / {filteredWords.length}
                </div>
              </div>

              <div className="bg-white p-10 rounded-[40px] shadow-xl shadow-yellow-900/5 border border-gray-100 text-center space-y-8 relative overflow-hidden">
                {feedback === 'correct' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 bg-green-50/90 flex flex-col items-center justify-center z-10"
                  >
                    <CheckCircle2 className="text-green-500 mb-2" size={64} />
                    <span className="text-2xl font-black text-green-600">太棒了！</span>
                  </motion.div>
                )}

                <div className="space-y-2">
                  <span className="text-sm font-bold uppercase tracking-widest text-yellow-500">{currentWord.unit}</span>
                  <h2 className="text-4xl font-black text-[#1A1A1A]">{currentWord.translation}</h2>
                </div>

                {mode === 'practice_fill' && (
                  <div className="text-xl text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-2xl">
                    {currentWord.sentence?.split(new RegExp(`(${currentWord.word})`, 'gi')).map((part, i) => (
                      <span key={i}>
                        {part.toLowerCase() === currentWord.word.toLowerCase() ? (
                          <span className="inline-block min-w-[100px] border-b-2 border-yellow-400 text-yellow-600 px-2 font-bold">
                            {feedback === 'correct' ? part : '______'}
                          </span>
                        ) : part}
                      </span>
                    ))}
                  </div>
                )}

                {mode === 'practice_scramble' && (
                  <div className="flex justify-center gap-2 flex-wrap">
                    {scrambleWord(currentWord.word).split('').map((char, i) => (
                      <div key={i} className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-xl font-bold text-orange-600 border-2 border-orange-100">
                        {char}
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-4">
                  <input 
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && checkAnswer(userInput)}
                    placeholder="输入单词拼写..."
                    className={cn(
                      "w-full text-center text-2xl font-bold p-4 rounded-2xl border-2 outline-none transition-all",
                      feedback === 'wrong' ? "border-red-400 bg-red-50 animate-shake" : "border-gray-100 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
                    )}
                    autoFocus
                  />
                  <button 
                    onClick={() => checkAnswer(userInput)}
                    className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/10"
                  >
                    检查答案
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {isLoading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-4">
            <RefreshCw className="text-yellow-500 animate-spin" size={48} />
            <p className="font-bold text-gray-500">AI 正在为你准备例句...</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ModeCard({ title, desc, icon, onClick, color }: { title: string, desc: string, icon: React.ReactNode, onClick: () => void, color: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "p-6 rounded-[32px] text-left transition-all border border-transparent hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 group",
        color
      )}
    >
      <div className="bg-white p-3 rounded-2xl shadow-sm w-fit mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </motion.button>
  );
}

function scrambleWord(word: string) {
  if (word.length <= 1) return word;
  let scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
  let attempts = 0;
  while (scrambled === word && attempts < 10) {
    scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
    attempts++;
  }
  return scrambled;
}
