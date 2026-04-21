import React from 'react';

/**
 * LEADERS SECTION COMPONENT
 *
 * What this does:
 * 1. Shows industry leaders and thought leaders
 * 2. Links to their social media (Twitter, LinkedIn)
 * 3. Shows what they focus on
 * 4. Explains why they matter
 */

export default function LeadersSection({ field }) {
  const leaders = field.leaders || [];

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Industry Leaders in {field.name}</h2>
        <p className="text-gray-300">
          Follow these brilliant minds to stay updated on cutting-edge developments
        </p>
      </div>

      {/* LEADERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {leaders.map((leader) => (
          <div
            key={leader.id}
            className="bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition-colors"
          >
            {/* Header - Name and Title */}
            <h3 className="text-2xl font-bold text-white mb-2">
              ⭐ {leader.name}
            </h3>
            <p className="text-blue-400 font-bold mb-4">
              {leader.title}
            </p>

            {/* Focus areas */}
            <div className="mb-4">
              <p className="text-gray-400 text-sm mb-2">Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {leader.focus.split(', ').map((area, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Why follow */}
            <p className="text-gray-300 mb-6 border-t border-slate-600 pt-4">
              💡 <strong>Why follow:</strong> {leader.why}
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {leader.twitter && (
                <a
                  href={`https://twitter.com/${leader.twitter.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-center transition-colors"
                >
                  𝕏 Twitter
                </a>
              )}
              {leader.linkedin && (
                <a
                  href={`https://linkedin.com/in/${leader.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-center transition-colors"
                >
                  in LinkedIn
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* TIP */}
      <div className="bg-blue-900 border border-blue-600 rounded-lg p-6">
        <p className="text-white">
          💡 <strong>Smart follow strategy:</strong>
        </p>
        <ul className="text-gray-300 mt-2 space-y-1">
          <li>✓ Follow people building things, not just commentators</li>
          <li>✓ Read papers and blogs, not just tweets</li>
          <li>✓ Engage with content thoughtfully</li>
          <li>✓ Build your own ideas inspired by theirs</li>
        </ul>
      </div>
    </div>
  );
}
