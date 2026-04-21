import React, { useState } from 'react';

/**
 * STUDY ROADMAP COMPONENT
 *
 * What this does:
 * 1. Shows a simple form where user inputs their current level
 * 2. Calls Claude API to generate a personalized study plan
 * 3. Displays the plan as a beautiful timeline
 * 4. User can regenerate with different options
 *
 * WHY THIS IS IMPRESSIVE:
 * - Uses AI to create personalized content
 * - Feels smart and conversational
 * - Takes user input to customize the output
 */

export default function StudyRoadmap({ field }) {
  const [currentLevel, setCurrentLevel] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // When user clicks "Generate Roadmap"
  const generateRoadmap = async () => {
    if (!currentLevel) {
      setError('Please select your current level');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Call Claude API to generate the roadmap
      const response = await fetch('http://localhost:8000/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          field: field.name,
          currentLevel: currentLevel,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate roadmap');

      const data = await response.json();
      setRoadmap(data.roadmap);
    } catch (err) {
      setError('Error generating roadmap. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Your Learning Roadmap</h2>
        <p className="text-gray-300">
          Get a personalized 12-month plan tailored to your experience level
        </p>
      </div>

      {/* INPUT SECTION */}
      {!roadmap ? (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h3 className="text-xl font-bold text-white mb-6">
            What's your current experience level?
          </h3>

          <div className="space-y-4 mb-6">
            {[
              { value: 'beginner', label: '🌱 Beginner', desc: 'I\'m new to this field' },
              { value: 'intermediate', label: '⬆️ Intermediate', desc: 'I have some experience' },
              { value: 'advanced', label: '🚀 Advanced', desc: 'I know the basics well' },
            ].map((option) => (
              <label key={option.value} className="flex items-center p-4 border border-slate-600 rounded-lg hover:bg-slate-700 cursor-pointer transition-colors">
                <input
                  type="radio"
                  name="level"
                  value={option.value}
                  checked={currentLevel === option.value}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  className="w-5 h-5"
                />
                <div className="ml-4">
                  <p className="font-bold text-white">{option.label}</p>
                  <p className="text-sm text-gray-400">{option.desc}</p>
                </div>
              </label>
            ))}
          </div>

          {error && (
            <p className="text-red-400 mb-4">{error}</p>
          )}

          <button
            onClick={generateRoadmap}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            {loading ? '⏳ Generating your roadmap...' : '🎯 Generate My Roadmap'}
          </button>
        </div>
      ) : (
        /* ROADMAP DISPLAY */
        <div className="space-y-6">
          <button
            onClick={() => setRoadmap(null)}
            className="text-blue-400 hover:text-blue-300 mb-4"
          >
            ← Generate a different roadmap
          </button>

          {/* Parse and display the roadmap */}
          <div className="space-y-4">
            {roadmap.split('\n\n').map((section, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-lg p-6"
              >
                <div className="prose prose-invert max-w-none">
                  {/* Make it readable by replacing ** with bold */}
                  <p className="text-gray-100 whitespace-pre-wrap">
                    {section.split('**').map((text, i) => (
                      i % 2 === 0 ? text : <strong key={i}>{text}</strong>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Download/Share CTA */}
          <div className="bg-blue-900 border border-blue-600 rounded-lg p-6 text-center">
            <p className="text-white mb-4">
              ✅ Roadmap generated! Print this page or screenshot it to reference later.
            </p>
            <button
              onClick={() => window.print()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              🖨️ Print Roadmap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
