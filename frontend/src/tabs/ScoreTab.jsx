import React, { useState } from "react";
import axios from "axios";

export default function ScoreTab() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!file && !text) { alert("Upload a resume or paste text"); return; }
    setLoading(true);
    try {
      if (file) {
        const fd = new FormData();
        fd.append("resume", file);
        const r = await axios.post("http://localhost:5000/api/score", fd);
        setResult(r.data);
      } else {
        const r = await axios.post("http://localhost:5000/api/score-text", { text });
        setResult(r.data);
      }
    } catch (e) { console.error(e); alert("Error contacting server"); }
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-3">Resume Scorer</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-500 mb-2">Upload PDF</label>
          <input type="file" accept=".pdf" onChange={(e)=>setFile(e.target.files[0])} className="block w-full"/>
          <div className="mt-3">
            <button onClick={analyze} disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded">
              {loading ? "Analyzing..." : "Analyze Upload"}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-500 mb-2">Or paste resume text</label>
          <textarea rows="8" value={text} onChange={e=>setText(e.target.value)} className="w-full p-3 rounded border bg-slate-50 dark:bg-slate-800"></textarea>
          <div className="mt-3">
            <button onClick={analyze} disabled={loading} className="border px-4 py-2 rounded">
              {loading ? "Analyzing..." : "Analyze Text"}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="mt-6 p-4 border rounded bg-slate-50 dark:bg-slate-800">
          <div className="text-sm text-slate-500">Score</div>
          <div className="text-3xl font-bold">{result.score ?? result}</div>
          {result.feedback && <ul className="mt-3 list-disc ml-5 text-sm">{result.feedback.map((f,i)=>(<li key={i}>{f}</li>))}</ul>}
        </div>
      )}
    </div>
  );
}
