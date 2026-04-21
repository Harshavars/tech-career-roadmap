import Homepage from './Homepage';
import Dashboard from './Dashboard';
import React, { useState } from 'react';
 import NewsFeed from './components/NewsFeed';
import StudyRoadmap from './components/StudyRoadmap';
import CoursesSection from './components/CoursesSection';
import JobsSection from './components/JobsSection';
import LeadersSection from './components/LeadersSection';
import ResumeAdvisor from './components/ResumeAdvisor';
/**
 * MAIN APP COMPONENT
 *
 * What this does:
 * 1. Manages the overall app state (which page user is on)
 * 2. Routes between Homepage and Dashboard
 * 3. Handles navigation
 *
 * How the flow works:
 * User lands → Homepage (picks field) → Dashboard (sees 6 sections)
 */

export default function App() {
  // Track which field user selected (null = on homepage)
  const [selectedField, setSelectedField] = useState(null);

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* If no field selected, show homepage */}
      {!selectedField ? (
        <Homepage onSelectField={setSelectedField} />
      ) : (
        /* If field selected, show dashboard */
        <Dashboard
          fieldId={selectedField}
          onBack={() => setSelectedField(null)}
        />
      )}
    </div>
  );
}
