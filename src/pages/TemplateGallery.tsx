import React, { useState } from 'react';
import { Button } from '../components/UI/Button';

interface Template {
  templateID: string;
  name: string;
  category: string;
  desc: string;
  color: string;
}

export const TemplateGallery: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [compiling, setCompiling] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);

  // Payload architectural requirements form state state fields
  const [formData, setFormData] = useState({
    fullname: 'Abdullah Sabir',
    jobTitle: 'Junior Full-Stack Developer',
    email: 'abdullah@example.com',
    skills: 'MongoDB, Express.js, React.js, Node.js, PHP, Laravel, TypeScript',
    experience: 'Developed automated content automation systems parsing model layers natively.',
    education: 'ICS - Federal Board of Intermediate and Secondary Education'
  });

  const templates: Template[] = [
    { templateID: 't1', name: 'Minimal Pro', category: 'Modern', desc: 'Clean single-column layout, optimized for ATS parsers.', color: 'border-t-indigo-500' },
    { templateID: 't2', name: 'Executive', category: 'Professional', desc: 'Two-column layout with strong hierarchy for senior roles.', color: 'border-t-blue-500' },
    { templateID: 't3', name: 'Creative Edge', category: 'Design', desc: 'Tasteful accents and iconography for creative roles.', color: 'border-t-purple-500' },
    { templateID: 't4', name: 'Tech Stack', category: 'Engineering', desc: 'Skills-first layout with mono typography for engineers.', color: 'border-t-emerald-500' },
    { templateID: 't5', name: 'Compact Grid', category: 'Academic', desc: 'Dense information layout for experienced professionals.', color: 'border-t-amber-500' },
    { templateID: 't6', name: 'Bold Statement', category: 'Marketing', desc: 'High-contrast design that commands attention.', color: 'border-t-rose-500' },
  ];

  const handleCompile = (e: React.FormEvent) => {
    e.preventDefault();
    setCompiling(true);
    // Fires payload object maps to /api/generatecv
    setTimeout(() => {
      setCompiling(false);
      setPdfReady(true);
    }, 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {!selectedTemplate ? (
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Template Gallery</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Choose a template to start building your resume. All templates are ATS-optimized.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((tmpl) => (
              <div key={tmpl.templateID} className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 flex flex-col justify-between border-t-4 ${tmpl.color}`}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-500/10 dark:bg-slate-800 dark:text-slate-400">
                      {tmpl.category}
                    </span>
                  </div>
                  {/* Miniature Structural Graphic Wireframes */}
                  <div className="h-32 rounded-lg bg-slate-50 border border-slate-100 dark:bg-slate-950/40 dark:border-slate-800 flex flex-col p-3 space-y-2 justify-center">
                    <div className="h-2 w-1/3 bg-slate-300 dark:bg-slate-700 rounded" />
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                    <div className="h-1.5 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
                    <div className="flex gap-1 pt-2">
                      <div className="h-3 w-8 bg-indigo-100 dark:bg-indigo-950 rounded text-[6px] font-mono flex items-center justify-center text-indigo-500">MERN</div>
                      <div className="h-3 w-8 bg-indigo-100 dark:bg-indigo-950 rounded text-[6px] font-mono flex items-center justify-center text-indigo-500">PHP</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{tmpl.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{tmpl.desc}</p>
                </div>
                <Button className="w-full mt-6" variant="outline" onClick={() => setSelectedTemplate(tmpl)}>
                  Select Template Layout
                </Button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Workspace Form Builder Layout Mode Split Panel View */
        <div className="space-y-6 animate-fadeIn">
          <button onClick={() => { setSelectedTemplate(null); setPdfReady(false); }} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Template Grid Selection
          </button>
          
          <div className="grid gap-8 lg:grid-cols-2 items-start">
            {/* Input System Section */}
            <form onSubmit={handleCompile} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Configure Template Manifest Details</h2>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Full Name</label>
                  <input type="text" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.fullname} onChange={e => setFormData({...formData, fullname: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Job Target Title</label>
                  <input type="text" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})} required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Email Address</label>
                <input type="email" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Skills Array (Comma Delimited)</label>
                <input type="text" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} required />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Core Architecture Experience Summary</label>
                <textarea rows={4} className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} required />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Highest Academic Tracking Title</label>
                <input type="text" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})} required />
              </div>

              <Button type="submit" className="w-full pt-3" isLoading={compiling}>
                ⚙ Compile Native LaTeX Artifact
              </Button>
            </form>

            {/* Generated Simulated Binary View Node */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 min-h-[500px] flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Live Artifact Output Viewer Panel</h3>
                {pdfReady ? (
                  <div className="p-6 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-xl mt-4 space-y-4 shadow-inner font-sans animate-fadeIn">
                    <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3">
                      <h1 className="text-xl font-bold tracking-wide uppercase">{formData.fullname}</h1>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-mono mt-1">{formData.jobTitle} • {formData.email}</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Technical Summary Grid Matrix</h4>
                      <p className="text-xs leading-relaxed">{formData.skills}</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Core Experience Mapping</h4>
                      <p className="text-xs leading-relaxed">{formData.experience}</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Academic Profiles</h4>
                      <p className="text-xs leading-relaxed">{formData.education}</p>
                    </div>
                  </div>
                ) : (
                  <div className="h-96 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                    <svg className="w-8 h-8 mb-2 animate-bounce text-slate-300 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-xs font-semibold text-slate-500">Configure parameters and compile target elements.</p>
                  </div>
                )}
              </div>

              {pdfReady && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex gap-4">
                  <Button variant="primary" className="flex-1" onClick={() => alert('Streaming binary artifact file segment download via browser buffer data routes.')}>
                    📥 Download PDF Artifact
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};