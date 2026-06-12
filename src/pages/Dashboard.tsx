import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/UI/Button';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const stats = [
    { label: 'Resumes Analyzed', value: '284,921', change: '+12.4%' },
    { label: 'Jobs Matched', value: '1.2M', change: '+8.7%' },
    { label: 'Active Users', value: '42,310', change: '+21.3%' },
    { label: 'ATS Pass Rate', value: '91.4%', change: '+3.2%' },
  ];

  const features = [
    { title: 'ATS Analysis', desc: 'Instant compatibility scoring against any job description. Understand exactly why you\'re being filtered out.', meta: '91% pass rate', icon: '⚡' },
    { title: 'LaTeX Compiling', desc: 'Professional PDF generation from battle-tested LaTeX templates. Pixel-perfect output every time.', meta: '50+ templates', icon: '📦' },
    { title: 'Dynamic Scraping', desc: 'Live job listings from LinkedIn, Indeed, and Glassdoor matched instantly to your uploaded CV.', meta: '1.2M jobs indexed', icon: '🔍' },
    { title: 'Layout Library', desc: 'Curated collection of ATS-friendly resume layouts designed by hiring managers and recruiters.', meta: '6 premium styles', icon: '📊' },
  ];

  const testimonials = [
    { quote: "Got 3x more callbacks after optimizing with ResumeAI. The ATS scorer is uncannily accurate.", author: "Sarah Chen", role: "Software Engineer @ Google", initial: "SC" },
    { quote: "The job matcher saved me 20 hours of searching. Found my dream role in a week.", author: "Marcus Williams", role: "Product Manager @ Stripe", initial: "MW" },
    { quote: "The LaTeX templates are genuinely beautiful. Hiring managers commented on my resume's design.", author: "Priya Patel", role: "Data Scientist @ Meta", initial: "PP" },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.type === 'dragenter' || e.type === 'dragover') setIsDragging(true);
    else setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowed.includes(file.type)) {
      setFile(file);
      setLoading(true);
      // Simulate /api/uploadcv transition logic
      setTimeout(() => {
        setLoading(false);
        navigate('/resume-scanner', { state: { initialFile: file.name } });
      }, 1500);
    } else {
      alert('Unsupported format. Please upload text-based PDF or DOCX architectural blueprints.');
    }
  };

  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-4 text-center space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900/60">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
          AI-Powered Resume Intelligence Platform
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 dark:text-white">
          Land your dream job with <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">AI-optimized</span> resumes
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-500 dark:text-slate-400">
          Upload your CV, match it against job descriptions, and get ATS-ready in minutes. Powered by advanced language models trained on 500K+ successful applications.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button onClick={() => navigate('/resume-scanner')}>Scan New Resume →</Button>
          <Button variant="outline" onClick={() => navigate('/builder')}>Browse Templates</Button>
        </div>

        {/* Upload Container Zone */}
        <div className="max-w-2xl mx-auto pt-8">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
              isDragging
                ? 'border-indigo-500 bg-indigo-50/40 dark:border-indigo-400 dark:bg-indigo-950/10'
                : 'border-slate-300 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-600 bg-white dark:bg-slate-900/40'
            }`}
          >
            <input type="file" id="hero-file-upload" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
            <div className="space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-600 shadow-sm border border-slate-200/60 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                {loading ? (
                  <svg className="animate-spin h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                )}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">Drop your CV here</span> for instant analysis
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500">Supports PDF and DOCX • Analyzed in under 3 seconds</p>
            </div>
          </div>
        </div>
      </section>

      {/* Numerical Metrics Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-md w-fit ml-auto">
                {stat.change}
              </div>
              <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">{stat.value}</p>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Ecosystem Functional Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Everything you need to get hired</h2>
          <p className="text-slate-500 dark:text-slate-400">A complete toolkit built for modern job seekers.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat, idx) => (
            <div key={idx} className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 transition-all hover:shadow-md">
              <div className="text-xs font-mono text-slate-400 border border-slate-200 dark:border-slate-800 rounded-md px-2 py-0.5 absolute top-6 right-6">
                {feat.meta}
              </div>
              <div className="text-2xl mt-2">{feat.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{feat.title}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Platform Block */}
      <section className="border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Trusted by 42,000+ job seekers</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((test, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/40 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-400 text-lg">
                    {Array.from({ length: 5 }).map((_, i) => <span key={i}>★</span>)}
                  </div>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">"{test.quote}"</p>
                </div>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center font-bold text-sm text-indigo-600 dark:text-indigo-400">
                    {test.initial}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{test.author}</h4>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};