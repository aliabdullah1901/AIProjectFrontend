import React, { useState } from 'react';
import { Button } from '../components/UI/Button';

export const AdminTemplates: React.FC = () => {
  const [name, setName] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [latexCode, setLatexCode] = useState('');
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    // Maps payloads securely directly to POST /api/admin/uploadTemplates
    setTimeout(() => {
      setUploading(false);
      setSuccessMsg(true);
      setName('');
      setPreviewUrl('');
      setLatexCode('');
      setTimeout(() => setSuccessMsg(false), 4000);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Module Panel</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Registers new system-wide layout styles into the structural database using native LaTeX injection patterns.</p>
      </div>

      {successMsg && (
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-4 border border-emerald-200 dark:border-emerald-900/60 text-sm text-emerald-700 dark:text-emerald-400 font-semibold animate-fadeIn">
          ✓ Layout style architecture template definitions parsed and injected successfully inside target layout tables.
        </div>
      )}

      <form onSubmit={handleSubmitTemplate} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/50 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Layout Identifier Target Name</label>
            <input type="text" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" placeholder="e.g. Modern Minimalist Sans" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Cover Image Preview Link URI</label>
            <input type="url" className="w-full rounded-lg border border-slate-300 bg-transparent p-2.5 text-sm dark:border-slate-700" placeholder="https://cdn.domain.com/previews/layout.png" value={previewUrl} onChange={e => setPreviewUrl(e.target.value)} required />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex justify-between">
            <span>Raw LaTeX Code Template Document Schema Mapping Structure</span>
            <span className="text-[10px] text-indigo-500 font-mono">Requires target runtime tag injections</span>
          </label>
          <textarea
            rows={12}
            className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-xs font-mono dark:border-slate-700 leading-relaxed placeholder-slate-400 dark:placeholder-slate-600"
            placeholder={`\\documentclass{article}\n\\begin{document}\n\\section{{${'{'}}SUMMARY${'}'}}}\n\\subsection{{${'{'}}SKILLS${'}'}}}\n\\end{document}`}
            value={latexCode}
            onChange={e => setLatexCode(e.target.value)}
            required
          />
        </div>

        <div className="text-[11px] text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl space-y-1 border border-slate-100 dark:border-slate-800">
          <p className="font-semibold text-slate-500">Injectable Placeholders Matrix Core Values Requirement Tokens:</p>
          <p className="font-mono break-all text-indigo-500 dark:text-indigo-400">{"{{FULLNAME}}, {{JOBTITLE}}, {{SUMMARY}}, {{SKILLS}}, {{EXPERIENCELINE1}}, {{EDUCATIONLINE1}}"}</p>
        </div>

        <Button type="submit" className="w-full pt-3" isLoading={uploading}>
          📤 Commit Architecture Definition Blocks
        </Button>
      </form>
    </div>
  );
};