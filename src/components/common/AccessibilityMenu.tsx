import React, { useState } from 'react';
import { Eye, Type, Activity, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AccessibilityMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const {
    fontSize, setFontSize,
    highContrast, setHighContrast,
    reducedMotion, setReducedMotion
  } = useApp();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-slate-700 transition-all flex items-center gap-1.5 text-xs font-medium"
        title="Accessibility Settings"
        aria-label="Accessibility Settings"
      >
        <Eye className="w-4 h-4 text-cyan-400" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 p-4 rounded-2xl glass-panel border border-slate-700 shadow-2xl z-50 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              Accessibility Controls
            </h4>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Font Size */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-cyan-400" /> Font Size
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['normal', 'large', 'xl'] as const).map(size => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`py-1.5 rounded-lg text-xs capitalize border transition-all ${
                    fontSize === size
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-300 font-medium">High Contrast Mode</span>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                highContrast ? 'bg-cyan-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  highContrast ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reduced Motion */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-300 font-medium flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-amber-400" /> Reduce Animations
            </span>
            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                reducedMotion ? 'bg-cyan-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  reducedMotion ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
