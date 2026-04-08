import React, { useEffect, useRef } from 'react';
import { StepData } from '../data/tutorialSteps';
import { motion, AnimatePresence } from 'motion/react';

interface StepPanelProps {
  steps: StepData[];
  currentStep: number;
  onStepClick: (index: number) => void;
}

export const StepPanel: React.FC<StepPanelProps> = ({ steps, currentStep, onStepClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active step
  useEffect(() => {
    if (containerRef.current) {
      const activeEl = containerRef.current.querySelector(`[data-step="${currentStep}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [currentStep]);

  return (
    <div 
      ref={containerRef}
      className="w-full h-full overflow-y-auto p-6 space-y-4 custom-scrollbar"
    >
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isPast = index < currentStep;

        return (
          <motion.div
            key={step.id}
            data-step={index}
            onClick={() => onStepClick(index)}
            className={`
              relative p-5 rounded-2xl border-2 transition-all cursor-pointer
              ${isActive 
                ? 'bg-white border-blue-500 shadow-md' 
                : isPast 
                  ? 'bg-slate-50 border-slate-200 hover:border-blue-300' 
                  : 'bg-slate-50/50 border-transparent opacity-60 hover:opacity-100'}
            `}
            whileHover={{ scale: isActive ? 1 : 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`
                p-2 rounded-lg 
                ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}
              `}>
                {step.icon}
              </div>
              <h3 className={`font-semibold text-lg ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                {step.title}
              </h3>
            </div>
            
            <p className={`text-sm mb-3 ${isActive ? 'text-slate-700' : 'text-slate-500'}`}>
              {step.desc}
            </p>

            {/* Detailed Math Proof (only visible if active or past) */}
            <AnimatePresence>
              {(isActive || isPast) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 mt-3 border-t border-slate-100">
                    <pre className="font-serif text-sm text-slate-600 whitespace-pre-wrap leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                      {step.detail}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};
