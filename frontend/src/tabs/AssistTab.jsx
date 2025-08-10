import React, { useState } from "react";
import axios from "axios";

export default function AssistTab(){
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const assist = async () => {
    if(!jobDesc) return alert("Paste job description");
    setLoading(true);
    try {
      const r = await axios.post("http://localhost:5000/api/assist", { jobDesc, resumeText });
      setResult(r.data);
    } catch(e){ console.error(e); alert("Error"); }
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-3">Resume Assist</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <textarea placeholder="Paste job description" value={jobDesc} onChange={e=>setJobDesc(e.target.value)} className="w-full p-3 rounded border" rows="8"/>
        <textarea placeholder="(Optional) paste your resume" value={resumeText} onChange={e=>setResumeText(e.target.value)} className="w-full p-3 rounded border" rows="8"/>
      </div>
      <div className="mt-3">
        <button onClick={assist} disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded">
          {loading ? "Working..." : "Get Suggestions & Cover Letter"}
        </button>
      </div>

      {result && (
        <div className="mt-4 p-4 border rounded bg-slate-50 dark:bg-slate-800">
          <h3 className="font-semibold">Suggestions</h3>
          <div className="mt-2 whitespace-pre-wrap">{result.suggestions || result}</div>
          {result.coverLetter && (
            <>
              <h3 className="mt-4 font-semibold">Cover Letter</h3>
              <div className="mt-2 whitespace-pre-wrap">{result.coverLetter}</div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
