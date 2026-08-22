import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const DisclaimerBanner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border-y border-amber-500/30 px-4 py-2.5 text-xs text-amber-200/90 text-center flex items-center justify-center gap-2">
      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
      <span>{t('disclaimerText')}</span>
    </div>
  );
};
