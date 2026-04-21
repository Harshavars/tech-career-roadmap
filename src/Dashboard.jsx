import React, { useState } from 'react';
import { getField } from './fieldData';
import NewsFeed from './components/NewsFeed';
import StudyRoadmap from './components/StudyRoadmap';
import CoursesSection from './components/CoursesSection';
import JobsSection from './components/JobsSection';
import LeadersSection from './components/LeadersSection';
import ResumeAdvisor from './components/ResumeAdvisor';

/**
 * DASHBOARD COMPONENT
 *
 * What this does:
 * 1. Shows the selected field's name at the top
 * 2. Displays a navigation bar with different sections
 * 3. Shows different content based on selected section
 * 4. Let's user go back to homepage
 */

export default function Dashboard({ fieldId, onBack }) {
  const field = getField(fieldId);
  const [activeSection, setActiveSection] = useState('overview');

  if (!field) {
    return <div>Field not found</div>;
  }

  // Navigation sections
  const sections = [
    { id: 'news', label: '📰 News Feed', icon: '📰' },
    { id: 'roadmap', label: '🗺️ Study Plan', icon: '🗺️' },
    { id: 'courses', label: '📚 Courses', icon: '📚' },
    { id: 'jobs', label: '💼 Jobs', icon: '💼' },
    { id: 'leaders', label: '⭐ Leaders', icon: '⭐' },
    { id: 'resume', label: '📄 Resume', icon: '📄' },
  ];

  // Render the active section
  const renderSection = () => {
    switch (activeSection) {
      case 'news':
        return <NewsFeed field={field} />;
      case 'roadmap':
        return <StudyRoadmap field={field} />;
      case 'courses':
        return <CoursesSection field={field} />;
      case 'jobs':
        return <JobsSection field={field} />;
      case 'leaders':
        return <LeadersSection field={field} />;
      case 'resume':
        return <ResumeAdvisor field={field} />;
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="text-gray-300 hover:text-white transition-colors text-2xl"
              >
                ←
              </button>
              <div>
                <p className="text-gray-400 text-sm">Learning Path</p>
                <h1 className="text-3xl font-bold text-white">
                  {field.icon} {field.name}
                </h1>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Demand: <span className="text-green-400 font-bold">{field.demand}</span></p>
              <p className="text-sm text-gray-400">Avg Salary: <span className="text-blue-400 font-bold">{field.salary}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 py-4">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {renderSection()}
      </div>
    </div>
  );
}
