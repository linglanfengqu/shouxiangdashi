import React, { useState, useEffect, useRef } from 'react';
import { analyzePalm } from './services/geminiService';
import UploadZone from './components/UploadZone';
import ResultSection from './components/ResultSection';
import Chart from './components/Chart';
import { AppState, AnalysisResult } from './types';

// Icons
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const HandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575V12a1.5 1.5 0 003 0 1.5 1.5 0 003 0m0 0V18.15a2.25 2.25 0 004.5 0v-7.475m-4.5 0h2.25" />
  </svg>
);

const FlowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h9.75m4.5-4.5v12m0 0l-3.75-3.75M17.25 21L21 17.25" />
  </svg>
);

const SourceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

const ConclusionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleFileSelect = async (file: File) => {
    setAppState(AppState.ANALYZING);
    setError(null);
    try {
      const data = await analyzePalm(file);
      setResult(data);
      setAppState(AppState.COMPLETE);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setAppState(AppState.ERROR);
    }
  };

  const resetAnalysis = () => {
    setAppState(AppState.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f0]">
      {/* Header */}
      <header className="py-8 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-cinzel text-stone-800 mb-2">手相宗师 · 玄师</h1>
        <p className="text-stone-500 font-serif italic">Hand of Destiny</p>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 max-w-4xl pb-12">
        
        {/* Upload Section */}
        {(appState === AppState.IDLE || appState === AppState.ANALYZING || appState === AppState.ERROR) && (
          <div className="mb-12 transition-all duration-500">
            <UploadZone 
              onFileSelect={handleFileSelect} 
              isProcessing={appState === AppState.ANALYZING} 
            />
            
            {appState === AppState.ANALYZING && (
              <div className="mt-8 text-center">
                <div className="inline-block mb-4">
                   <div className="w-3 h-3 bg-stone-400 rounded-full inline-block animate-bounce mx-1"></div>
                   <div className="w-3 h-3 bg-stone-400 rounded-full inline-block animate-bounce mx-1" style={{animationDelay: '0.2s'}}></div>
                   <div className="w-3 h-3 bg-stone-400 rounded-full inline-block animate-bounce mx-1" style={{animationDelay: '0.4s'}}></div>
                </div>
                <p className="text-stone-600 font-serif animate-pulse">玄师正在凝神观相，请稍候...</p>
                <p className="text-stone-400 text-sm mt-2 font-serif">解读生命剧本 · 分析能量流动 · 洞察天赋潜能</p>
              </div>
            )}

            {appState === AppState.ERROR && (
              <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg text-center text-red-700 font-serif">
                <p>{error}</p>
                <button 
                  onClick={resetAnalysis}
                  className="mt-4 px-6 py-2 bg-stone-800 text-white rounded hover:bg-stone-700 transition-colors font-serif"
                >
                  重试
                </button>
              </div>
            )}
          </div>
        )}

        {/* Result Section */}
        {appState === AppState.COMPLETE && result && (
          <div ref={resultRef} className="space-y-12">
            
            {/* 1. Atmosphere */}
            <ResultSection title="第一步：观其气象" delay={100} icon={<EyeIcon />}>
              <div className="bg-stone-100 p-6 rounded-lg border-l-4 border-stone-400 shadow-sm">
                <p className="font-bold text-stone-800 mb-2">整体印象：{result.atmosphere.impression}</p>
                <p className="text-stone-600 italic">能量类型：{result.atmosphere.energyType}</p>
              </div>
            </ResultSection>

            {/* 2. Foundation */}
            <ResultSection title="第二步：定其根基" delay={300} icon={<HandIcon />}>
               <div className="mb-4">
                 <span className="inline-block px-3 py-1 bg-stone-200 text-stone-700 rounded-full text-sm font-semibold mb-3">
                   {result.foundation.handShape}
                 </span>
                 <p>{result.foundation.coreAnalysis}</p>
               </div>
            </ResultSection>

            {/* 3. Flow */}
            <ResultSection title="第三步：察其流动" delay={500} icon={<FlowIcon />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-white rounded shadow-sm border border-stone-100">
                  <h3 className="font-cinzel text-lg text-stone-800 mb-2 border-b border-stone-200 pb-1">生命线</h3>
                  <p className="text-sm text-stone-600">{result.flow.lifeLine}</p>
                </div>
                <div className="p-4 bg-white rounded shadow-sm border border-stone-100">
                  <h3 className="font-cinzel text-lg text-stone-800 mb-2 border-b border-stone-200 pb-1">智慧线</h3>
                  <p className="text-sm text-stone-600">{result.flow.wisdomLine}</p>
                </div>
                <div className="p-4 bg-white rounded shadow-sm border border-stone-100">
                  <h3 className="font-cinzel text-lg text-stone-800 mb-2 border-b border-stone-200 pb-1">感情线</h3>
                  <p className="text-sm text-stone-600">{result.flow.emotionLine}</p>
                </div>
                <div className="p-4 bg-white rounded shadow-sm border border-stone-100">
                  <h3 className="font-cinzel text-lg text-stone-800 mb-2 border-b border-stone-200 pb-1">事业线</h3>
                  <p className="text-sm text-stone-600">{result.flow.careerLine}</p>
                </div>
              </div>
            </ResultSection>

            {/* 4. Source */}
            <ResultSection title="第四步：探其源泉" delay={700} icon={<SourceIcon />}>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2">
                  <p className="mb-4">{result.source.analysis}</p>
                </div>
                <div className="w-full md:w-1/2">
                  <Chart data={result.source.mounts} />
                </div>
              </div>
            </ResultSection>

            {/* 5. Conclusion */}
            <ResultSection title="第五步：归其大道" delay={900} icon={<ConclusionIcon />}>
              <div className="space-y-6">
                <div className="bg-stone-800 text-stone-100 p-6 rounded-lg shadow-lg">
                   <h3 className="font-cinzel text-xl text-amber-400 mb-3">核心故事</h3>
                   <p className="leading-relaxed opacity-90">{result.conclusion.story}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-amber-50 p-6 rounded-lg border border-amber-200">
                    <h3 className="font-cinzel text-lg text-amber-800 mb-2">天赋潜能</h3>
                    <p className="text-stone-700 text-sm">{result.conclusion.potential}</p>
                  </div>
                  <div className="bg-stone-200 p-6 rounded-lg border border-stone-300">
                    <h3 className="font-cinzel text-lg text-stone-800 mb-2">修行建议</h3>
                    <p className="text-stone-700 text-sm">{result.conclusion.advice}</p>
                  </div>
                </div>
              </div>
            </ResultSection>

            <div className="text-center pt-8">
              <button 
                onClick={resetAnalysis}
                className="px-8 py-3 bg-transparent border border-stone-400 text-stone-600 rounded hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-300 font-serif"
              >
                解读另一只手
              </button>
            </div>

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-stone-400 text-sm font-serif border-t border-stone-200 mt-auto">
        <p>© {new Date().getFullYear()} Hand of Destiny. Created by 灵兰风曲.</p>
      </footer>
    </div>
  );
};

export default App;
