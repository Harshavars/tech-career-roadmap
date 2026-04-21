import React from 'react';

/**
 * JOBS SECTION COMPONENT
 *
 * What this does:
 * 1. Shows top companies hiring in this field
 * 2. Displays salary ranges, locations, job titles
 * 3. Helps users understand the job market
 */

export default function JobsSection({ field }) {
  const companies = field.companies || [];

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Job Market for {field.name}</h2>
        <p className="text-gray-300">
          Top companies hiring and salary expectations
        </p>
      </div>

      {/* COMPANIES */}
      <div className="space-y-4">
        {companies.map((company, idx) => (
          <div
            key={idx}
            className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition-colors"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left side - Company info */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {company.name}
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-bold">📍 {company.location}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Job Title</p>
                    <p className="text-white font-bold">{company.role}</p>
                  </div>
                </div>
              </div>

              {/* Right side - Salary */}
              <div className="flex items-end">
                <div className="w-full">
                  <p className="text-gray-400 text-sm mb-2">Salary Range (US)</p>
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-4">
                    <p className="text-white font-bold text-lg">
                      💰 {company.salaryRange}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MARKET INSIGHTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-900 border border-blue-600 rounded-lg p-6 text-center">
          <p className="text-4xl font-bold text-blue-400 mb-2">📈</p>
          <p className="text-gray-300">High Demand</p>
          <p className="text-white font-bold text-xl">{field.demand}</p>
        </div>

        <div className="bg-green-900 border border-green-600 rounded-lg p-6 text-center">
          <p className="text-4xl font-bold text-green-400 mb-2">💵</p>
          <p className="text-gray-300">Average Salary</p>
          <p className="text-white font-bold text-xl">{field.salary}</p>
        </div>

        <div className="bg-purple-900 border border-purple-600 rounded-lg p-6 text-center">
          <p className="text-4xl font-bold text-purple-400 mb-2">🎯</p>
          <p className="text-gray-300">Growth Rate</p>
          <p className="text-white font-bold text-xl">Rising Fast</p>
        </div>
      </div>

      {/* JOB BOARDS */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Where to Find Jobs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
            { name: 'Levels.fyi', url: 'https://levels.fyi' },
            { name: 'GitHub Jobs', url: 'https://github.com/jobs' },
            { name: 'AngelList', url: 'https://angel.co' },
          ].map((board, idx) => (
            <a
              key={idx}
              href={board.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-lg transition-colors"
            >
              🔗 {board.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
