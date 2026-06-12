import React from 'react';

interface CompatibilityDialProps {
  score: number;
}

export const CompatibilityDial: React.FC<CompatibilityDialProps> = ({ score }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (val: number) => {
    if (val >= 80) return 'stroke-emerald-500';
    if (val >= 50) return 'stroke-amber-500';
    return 'stroke-rose-500';
  };

  const getBgColor = (val: number) => {
    if (val >= 80) return 'text-emerald-50 dark:text-emerald-950/30 bg-emerald-50/50 dark:bg-emerald-950/20';
    if (val >= 50) return 'text-amber-50 dark:text-amber-950/30 bg-amber-50/50 dark:bg-amber-950/20';
    return 'text-rose-50 dark:text-rose-950/30 bg-rose-50/50 dark:bg-rose-950/20';
  };

  return (
    <div className={`flex flex-col items-center justify-center p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 ${getBgColor(score)}`}>
      <div className="relative flex items-center justify-center">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle cx="64" cy="64" r={radius} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="10" fill="transparent" />
          <circle
            cx="64"
            cy="64"
            r={radius}
            className={`transition-all duration-1000 ease-out ${getColor(score)}`}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-3xl font-extrabold text-slate-800 dark:text-slate-100">{score}%</span>
      </div>
      <p className="mt-4 font-semibold text-slate-700 dark:text-slate-300">ATS Match Integrity</p>
    </div>
  );
};