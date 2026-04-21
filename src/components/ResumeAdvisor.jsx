import React, { useState } from 'react';

/**
 * RESUME ADVISOR COMPONENT
 *
 * What this does:
 * 1. Takes user's background/experience input
 * 2. Calls Claude API to generate optimized resume advice
 * 3. Shows: skills to highlight, projects that matter, certifications to pursue
 * 4. Tailored to the chosen field
 */

export default function ResumeAdvisor({ field }) {
  const [background, setBackground] = useState('');
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateAdvice = async () => {
    if (!background.trim()) {
      setError('Please tell us about your background');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/generate-resume-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          field: field.name,
          background: background,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate advice');

      const data = await response.json();
      setAdvice(data.advice);
    } catch (err) {
      setError('Error generating advice. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Resume Advisor</h2>
        <p className="text-gray-300">
          Get AI-powered advice on how to optimize your resume for {field.name} roles
        </p>
      </div>

      {!advice ? (
        /* INPUT SECTION */
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h3 className="text-xl font-bold text-white mb-6">
            Tell us about your background
          </h3>

          <textarea
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            placeholder="E.g., I'm a software engineer with 3 years of experience in web development. I've worked with Python, JavaScript, and React. I have a degree in Computer Science. I want to transition into Machine Learning..."
            className="w-full h-32 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />

          <p className="text-sm text-gray-400 mt-2">
            Share your experience, skills, education, projects, and goals
          </p>

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}

          <button
            onClick={generateAdvice}
            disabled={loading}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            {loading ? '⏳ Analyzing your profile...' : '📄 Get Resume Advice'}
          </button>
        </div>
      ) : (
        /* ADVICE DISPLAY */
        <div className="space-y-6">
          <button
            onClick={() => setAdvice(null)}
            className="text-blue-400 hover:text-blue-300 mb-4"
          >
            ← Analyze a different background
          </button>

          {/* Parse and display advice */}
          <div className="space-y-4">
            {advice.split('\n\n').map((section, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-lg p-6"
              >
                <p className="text-gray-100 whitespace-pre-wrap leading-relaxed">
                  {section.split('**').map((text, i) => (
                    i % 2 === 0 ? text : <strong key={i} className="text-blue-300">{text}</strong>
                  ))}
                </p>
              </div>
            ))}
          </div>

          {/* ACTION ITEMS */}
          <div className="bg-green-900 border border-green-600 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">✅ Next Steps</h3>
            <ul className="text-gray-100 space-y-2">
              <li>1. Review the advice above and identify what applies to you</li>
              <li>2. Update your resume with recommended changes</li>
              <li>3. Highlight relevant projects and skills prominently</li>
              <li>4. Take recommended courses and get certifications</li>
              <li>5. Build projects to showcase your skills</li>
            </ul>
          </div>

          {/* SHARE */}
          <div className="text-center">
            <button
              onClick={() => window.print()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              🖨️ Print This Advice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
