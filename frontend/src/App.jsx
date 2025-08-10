import { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-50 via-white to-blue-50 px-6 py-12 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-6xl font-extrabold text-indigo-900 mb-3 tracking-wide">ResumeGenie</h1>
          <p className="text-xl text-indigo-700 max-w-lg mx-auto leading-relaxed">
            AI-powered Resume Scoring, Building, and Enhancement — made simple & smart.
          </p>
        </header>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 gap-8 mb-12">
          {[
            { title: "Resume Scorer", desc: "Upload your resume and get an AI score instantly." },
            { title: "Resume Builder", desc: "Create a professional resume from scratch." },
            { title: "Resume Enhancer", desc: "Improve your resume with AI suggestions." },
            { title: "Resume Assist", desc: "Get personalized cover letter & job tips." }
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-transform duration-300 ease-in-out transform hover:-translate-y-1"
              style={{ backdropFilter: 'saturate(180%) blur(12px)' }}
            >
              <h2 className="text-3xl font-semibold text-indigo-800 mb-3">{f.title}</h2>
              <p className="text-indigo-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* PDF Upload */}
        <div className="bg-white rounded-3xl shadow-lg p-10 max-w-md mx-auto">
          <h3 className="text-3xl font-semibold text-indigo-800 mb-6 text-center">Upload Your Resume</h3>

          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 rounded-xl p-8 cursor-pointer hover:border-indigo-500 transition-colors"
          >
            <svg
              className="w-12 h-12 text-indigo-400 mb-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="text-indigo-600 font-medium">Drag & drop your PDF here or click to browse</span>
            <input
              id="file-upload"
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </label>

          {file && (
            <p className="mt-4 text-indigo-700 text-center font-semibold">
              Selected File: <span className="italic">{file.name}</span>
            </p>
          )}

          <button
            disabled={!file}
            className={`mt-8 w-full px-6 py-3 rounded-full text-white font-semibold shadow-lg transition
              ${file ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 cursor-pointer' : 'bg-indigo-300 cursor-not-allowed'}`}
          >
            Analyze Resume
          </button>
        </div>
      </div>
    </div>
  );
}
