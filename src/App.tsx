import React, { useState, useEffect, useRef } from 'react';
import { GeometrySVG } from './components/GeometrySVG';
import { StepPanel } from './components/StepPanel';
import { tutorialSteps } from './data/tutorialSteps';
import { ttsService, TTSStatus } from './services/ttsService';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Volume2 } from 'lucide-react';
import { motion, animate } from 'motion/react';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [ttsStatus, setTtsStatus] = useState<TTSStatus>('idle');
  const [theta, setTheta] = useState(tutorialSteps[0].theta);
  
  const stepData = tutorialSteps[currentStep];

  // Handle TTS Playback
  useEffect(() => {
    // Stop any ongoing TTS when step changes
    ttsService.stop();
    setTtsStatus('loading');

    // Start playing new step TTS
    ttsService.play({
      text: stepData.tts,
      onStart: () => setTtsStatus('playing'),
      onEnd: () => setTtsStatus('idle'),
      onError: () => setTtsStatus('idle') // Fallback to idle on error
    });

    return () => {
      ttsService.stop();
    };
  }, [currentStep]);

  // Handle Geometry Animation (Theta)
  useEffect(() => {
    const targetTheta = stepData.theta;
    if (Math.abs(theta - targetTheta) > 0.01) {
      const controls = animate(theta, targetTheta, {
        duration: 1.5,
        ease: "easeInOut",
        onUpdate: (v) => setTheta(v)
      });
      return controls.stop;
    }
  }, [currentStep, stepData.theta]);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  const toggleTTS = () => {
    if (ttsStatus === 'playing') {
      ttsService.stop();
      setTtsStatus('paused');
    } else {
      setTtsStatus('loading');
      ttsService.play({
        text: stepData.tts,
        onStart: () => setTtsStatus('playing'),
        onEnd: () => setTtsStatus('idle'),
        onError: () => setTtsStatus('idle')
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans text-slate-900">
      
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col border border-slate-200">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-100 flex items-center px-6 justify-between bg-white z-10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full tracking-wider">
              几何动点
            </span>
            <h1 className="text-xl font-bold text-slate-800">等腰直角三角形旋转最值问题</h1>
          </div>
          <div className="text-sm font-medium text-slate-400">
            步骤 {currentStep + 1} / {tutorialSteps.length}
          </div>
        </header>

        {/* Content Area (Fixed Height 570px) */}
        <div className="flex flex-col md:flex-row h-[570px] relative">
          
          {/* Left: Visual/SVG Area (55%) */}
          <div className="w-full md:w-[55%] h-full bg-white relative flex flex-col">
            
            {/* SVG Geometry */}
            <div className="flex-1 relative">
              <GeometrySVG step={currentStep} theta={theta} />
            </div>

            {/* Subtitle Overlay (Floating at bottom of left area) */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-20">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={currentStep}
                className="bg-slate-900/70 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/10 flex gap-4 items-start"
              >
                <button 
                  onClick={toggleTTS}
                  className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  {ttsStatus === 'playing' ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                
                <div className="flex-1 max-h-[100px] overflow-y-auto custom-scrollbar pr-2">
                  <p className="text-white/90 text-sm leading-relaxed font-medium">
                    {stepData.tts}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Logic/Step Area (45%) */}
          <div className="w-full md:w-[45%] h-full bg-slate-50 border-l border-slate-100">
            <StepPanel 
              steps={tutorialSteps} 
              currentStep={currentStep} 
              onStepClick={setCurrentStep} 
            />
          </div>
        </div>

        {/* Footer Controls */}
        <footer className="h-16 border-t border-slate-100 bg-white flex items-center justify-between px-6 z-10">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors font-medium text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            重新开始
          </button>

          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed text-slate-600 bg-slate-100 hover:bg-slate-200"
            >
              <ChevronLeft className="w-4 h-4" />
              上一步
            </button>
            <button 
              onClick={handleNext}
              disabled={currentStep === tutorialSteps.length - 1}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
