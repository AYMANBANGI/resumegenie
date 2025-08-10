import React, { useState } from "react";
import axios from "axios";

export default function EnhanceTab(){
  const [text, setText] = useState("");
  const [out, setOut] = useState(null);
  const [loading, setLoading] = useState(false);

  const enhance = async () => {
    if(!text) return alert("Paste your resume text");
    setLoading(true);
    try {
      const r = await axios.post("http://localhost:5000/api/enhance", { text });
      setOut(r.data.enhanced || r.data);
    } catch(e) { console.error(e); alert("Error"); }
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-3">Resume Enhancer</h2>
      <textarea rows="10" value={text} onChange={e=>setText(e.target.value)} className="w-full p-3 rounded border bg-slate-50 dark:bg-slate-800"/>
      <div className="mt-3 flex gap-2">
        <button onClick={enhance} disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded">{loading ? "Improving..." : "Enhance"}</button>
        <button onClick={()=>setText("")} className="border px-4 py-2 rounded">Clear</button>
      </div>

      {out && (
        <div className="mt-4 p-4 border rounded bg-slate-50 dark:bg-slate-800">
          <div className="whitespace-pre-wrap">{out}</div>
        </div>
      )}
    </div>
  );
}
