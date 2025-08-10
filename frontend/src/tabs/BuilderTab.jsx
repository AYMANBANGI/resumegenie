import React, { useState } from "react";

export default function BuildTab(){
  const [form, setForm] = useState({ name:"", title:"", summary:"", skills:"" });
  const [preview, setPreview] = useState(null);

  const generatePreview = () => {
    // simple client-side preview
    setPreview({
      ...form,
      createdAt: new Date().toLocaleString()
    });
  };

  return (
    <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-3">Resume Builder</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full p-2 mb-2 rounded border"/>
          <input placeholder="Professional title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full p-2 mb-2 rounded border"/>
          <textarea placeholder="Summary" value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})} className="w-full p-2 mb-2 rounded border" rows="5"/>
          <input placeholder="Skills (comma separated)" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} className="w-full p-2 mb-2 rounded border"/>
          <button onClick={generatePreview} className="bg-green-600 text-white px-4 py-2 rounded">Generate Preview</button>
        </div>

        <div>
          <div className="text-sm text-slate-500 mb-2">Live Preview</div>
          {preview ? (
            <div className="p-4 border rounded bg-slate-50 dark:bg-slate-800">
              <div className="text-2xl font-bold">{preview.name || "Your Name"}</div>
              <div className="text-sm text-slate-500">{preview.title}</div>
              <div className="mt-2">{preview.summary}</div>
              <div className="mt-3 text-sm"><strong>Skills:</strong> {preview.skills}</div>
              <div className="mt-4 text-xs text-slate-400">{preview.createdAt}</div>
            </div>
          ) : <div className="text-slate-500">Fill the form to preview your resume</div>}
        </div>
      </div>
    </div>
  );
}
