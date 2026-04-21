import React from 'react';
import { getAllFields } from './fieldData';

/**
 * HOMEPAGE COMPONENT
 *
 * What this does:
 * 1. Shows a beautiful hero section (title, description)
 * 2. Displays field cards (AI/ML, Web3, Cloud, etc.)
 * 3. User clicks a field to enter the dashboard
 */

export default function Homepage({ onSelectField }) {
  const fields = getAllFields();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      {/* HERO SECTION */}
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Tech Career Roadmap
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Choose your path in tech. Get personalized learning plans, top courses,
          job market insights, and connect with industry leaders.
        </p>
      </div>

      {/* FIELD CARDS GRID */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Map over all fields and create a card for each */}
          {fields.map((field) => (
            <div
              key={field.id}
              onClick={() => onSelectField(field.id)}
              className="group cursor-pointer"
            >
              {/* Card Container */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 h-full
                            hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300
                            border border-slate-600 hover:border-blue-400
                            transform hover:scale-105">

                {/* Icon */}
                <div className="text-4xl mb-4">{field.icon}</div>

                {/* Field Name */}
                <h2 className="text-2xl font-bold text-white mb-2">
                  {field.name}
                </h2>

                {/* Description */}
                <p className="text-gray-300 mb-4">
                  {field.description}
                </p>

                {/* Stats Row */}
                <div className="flex justify-between items-center border-t border-slate-600 pt-4">
                  <div>
                    <p className="text-xs text-gray-400">Demand</p>
                    <p className="text-sm font-bold text-green-400">{field.demand}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Salary</p>
                    <p className="text-sm font-bold text-blue-400">{field.salary}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white
                                group-hover:text-blue-400 transition-colors">
                      Explore →
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="border-t border-slate-700 py-8 px-4 text-center text-gray-400">
        <p>Click any field to start your personalized learning journey</p>
      </div>
    </div>
  );
}
