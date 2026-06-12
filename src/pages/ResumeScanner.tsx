import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../components/UI/Button';
import { CompatibilityDial } from '../components/Features/CompatibilityDial';

interface ScannerResult {
  compatibilityRating: number;
  suggestedKeywords: string[];
  overallScore: number;
  formattingFeedback: string;
  suggestions: string[];
}

export const ResumeScanner: React.FC = () => {
  const location = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ScannerResult | null>(null);

  useEffect(() => {
    if (location.state?.initialFile) {
      // Mock File creation to signify uploaded status inherited from home
      setFile(new File([], location.state.initialFile));
    }
  }, [location]);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !jobDescription.trim()) return;

    setIsAnalyzing(true);
    // Combines backend architectures of /api/compare and /api/reviewcv
    setTimeout(() => {
      setResults({
        compatibilityRating: 85,
        suggestedKeywords: ['Docker', 'JWT Authentication', 'Kubernetes', 'Redis caching', 'TypeScript schemas'],
        overallScore: 78,
        formattingFeedback: 'Formatting looks standard and parses cleanly. Consider expanding experience items with explicit business impacts.',
        suggestions: [
          'Add more action verbs at the beginning of experience entries.',
          'Ensure GitHub and portfolio URLs are absolute, clickable hyperlinks.',
          'Quantify metrics (e.g., Optimized db latency by 24%).'
        ]
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Upload & Compare CV</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Upload your CV and paste a job description to get an instant compatibility analysis.</p>
      </div>

      <form onSubmit={handleAnalyze} className="grid gap-8 lg:grid-cols-2 items-start">
        {/* Workspace Operations Input Controls */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-4">
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">Your Resume</label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center relative hover:border-indigo-500 transition-colors">
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                onChange={(e) => e.target.files && setFile(e.target.files[0])}
                accept=".pdf,.doc,.docx"
              />
              <svg className="mx-auto h-8 w-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 012-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 block">
                {file ? file.name : 'Drop PDF or DOCX here'}
              </span>
              <span className="text-xs text-slate-400 block mt-1">or click to browse files</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-4">
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">Job Description</label>
            <textarea
              rows={8}
              className="w-full rounded-xl border border-slate-300 bg-transparent p-4 text-sm shadow-sm placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:placeholder-slate-500"
              placeholder="Paste the target job description here... Example: We are looking for a Senior Software Engineer with 5+ years of experience in React, TypeScript, and Node.js..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" isLoading={isAnalyzing} disabled={!file || !jobDescription.trim()}>
            ✨ Analyze Compatibility
          </Button>
        </div>

        {/* Analytics Result Generation Visualization Node */}
        <div className="space-y-6">
          {results ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Analytical Breakdown</h2>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <CompatibilityDial score={results.compatibilityRating} />
                <div className="flex flex-col justify-center p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30">
                  <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{results.overallScore}/100</span>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-2">Overall ATS Audit Grade</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Based on text node readability parameters.</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Missing Semantic Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {results.suggestedKeywords.map((word, idx) => (
                    <span key={idx} className="inline-flex items-center rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/10 dark:bg-rose-950/30 dark:text-rose-400">
                      +{word}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Formatting Feedback</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  {results.formattingFeedback}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Actionable Suggestions</h3>
                <ul className="space-y-2">
                  {results.suggestions.map((sug, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <span className="text-indigo-500 mt-0.5">✓</span>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 h-[500px] flex flex-col items-center justify-center p-8 text-center text-slate-400 dark:text-slate-600">
              <svg className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
              </svg>
              <p className="font-semibold text-slate-500 dark:text-slate-400">Awaiting Aggregation Execution</p>
              <p className="text-xs max-w-xs mt-1">Provide data layout streams on the left and tap analyze to spin up execution engines.</p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};