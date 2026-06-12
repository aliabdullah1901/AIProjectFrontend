import React, { useState } from 'react';
import { Button } from '../components/UI/Button';

interface JobListing {
  title: string;
  company: string;
  location: string;
  url: string;
  source: 'LinkedIn' | 'Indeed';
}

export const JobMatcher: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [searching, setSearching] = useState(false);
  const [jobs, setJobs] = useState<JobListing[] | null>(null);

  const handleFindJobs = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setSearching(true);
    // Maps to pipeline endpoint POST /api/findjobs
    setTimeout(() => {
      setJobs([
        { title: 'Junior Full-Stack Engineer', company: 'Tech Solutions Inc', location: 'Remote', url: 'https://www.linkedin.com/jobs/view/123', source: 'LinkedIn' },
        { title: 'Associate MERN Stack Developer', company: 'Innovation Hub Labs', location: 'Islamabad, PK', url: 'https://www.indeed.com/view/456', source: 'Indeed' },
        { title: 'Backend Software Developer (Node/Express)', company: 'Global Stream Corp', location: 'Rawalpindi, PK', url: 'https://www.linkedin.com/jobs/view/789', source: 'LinkedIn' },
      ]);
      setSearching(false);
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Aggregated Job Matcher</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Upload your CV once — get matched against thousands of live job listings.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3 items-start">
        {/* Upload Column Map */}
        <div className="lg:col-span-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Your Resume</h3>
          <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center relative hover:border-indigo-500 transition-colors">
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" onChange={(e) => e.target.files && setFile(e.target.files[0])} accept=".pdf,.doc,.docx" />
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 block break-all">
              {file ? file.name : 'Upload CV to find jobs'}
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5">PDF or DOCX</span>
          </div>
          <Button onClick={handleFindJobs} className="w-full" isLoading={searching} disabled={!file}>
            Scrape Pipeline Channels
          </Button>
        </div>

        {/* Dynamic Aggregated Outputs Node */}
        <div className="lg:col-span-2 space-y-4">
          {jobs ? (
            <div className="grid gap-4 animate-fadeIn">
              {jobs.map((job, idx) => (
                <div key={idx} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                  <div className="space-y-1">
                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                      job.source === 'LinkedIn' 
                        ? 'bg-blue-50 text-blue-700 ring-blue-700/10 dark:bg-blue-950/30 dark:text-blue-400'
                        : 'bg-indigo-50 text-indigo-700 ring-indigo-700/10 dark:bg-indigo-950/30 dark:text-indigo-400'
                    }`}>
                      {job.source}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{job.title}</h3>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{job.company} • <span className="text-slate-400">{job.location}</span></p>
                  </div>
                  <a href={job.url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
                    View Posting →
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 h-64 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 p-6">
              <svg className="w-10 h-10 text-slate-300 dark:text-slate-700 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Upload your CV to see matched jobs</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};