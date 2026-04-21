import React, { useState } from 'react';

/**
 * COURSES SECTION COMPONENT
 *
 * What this does:
 * 1. Shows best courses for the field
 * 2. Displays filter options (beginner, intermediate, advanced)
 * 3. Shows course details: instructor, rating, cost, duration
 * 4. Links to actual courses
 */

export default function CoursesSection({ field }) {
  const courses = field.courses || [];
  const [selectedLevel, setSelectedLevel] = useState('All');

  // Filter courses by level
  const filteredCourses = selectedLevel === 'All'
    ? courses
    : courses.filter(c => c.level === selectedLevel);

  const levels = ['All', ...new Set(courses.map(c => c.level))];

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Best Courses for {field.name}</h2>
        <p className="text-gray-300">
          Hand-picked courses from the best platforms and instructors
        </p>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap gap-2">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`px-4 py-2 rounded-lg transition-all ${
              selectedLevel === level
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* COURSES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <a
            key={course.id}
            href={course.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600 rounded-lg p-6 h-full
                          hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20
                          transition-all duration-300">

              {/* Provider Badge */}
              <div className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm mb-4">
                {course.provider}
              </div>

              {/* Course Name */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                {course.name}
              </h3>

              {/* Instructor */}
              <p className="text-gray-400 text-sm mb-4">
                by <strong className="text-gray-300">{course.instructor}</strong>
              </p>

              {/* Description/Stats Row */}
              <div className="space-y-3 border-t border-slate-600 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white font-bold">{course.duration}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Students</span>
                  <span className="text-white font-bold">{course.students}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Rating</span>
                  <span className="text-yellow-400 font-bold">⭐ {course.rating}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Cost</span>
                  <span className={`font-bold ${
                    course.cost === 'Free' ? 'text-green-400' : 'text-blue-400'
                  }`}>
                    {course.cost}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6 pt-4 border-t border-slate-600">
                <div className="text-blue-400 group-hover:text-blue-300 font-bold">
                  Enroll Now →
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* TIPS */}
      <div className="bg-green-900 border border-green-600 rounded-lg p-6 space-y-2">
        <p className="text-white">
          ✅ <strong>Learning tip:</strong> Start with beginner courses, then move to intermediate.
        </p>
        <p className="text-white">
          ✅ <strong>Time management:</strong> Dedicate 5-10 hours per week consistently.
        </p>
        <p className="text-white">
          ✅ <strong>Build projects:</strong> Don't just watch - implement what you learn.
        </p>
      </div>
    </div>
  );
}
