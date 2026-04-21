import React from 'react';

/**
 * NEWS FEED COMPONENT
 *
 * What this does:
 * 1. Displays latest news from the field
 * 2. Each news item is a clickable card
 * 3. Shows date, title, source
 *
 * WHY THIS IS USEFUL:
 * - Keeps users updated on trends
 * - Shows what's happening in the field RIGHT NOW
 * - Motivates them by showing active development
 */

export default function NewsFeed({ field }) {
  const news = field.newsSources || [];

  // Format date nicely
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Latest News in {field.name}</h2>
        <p className="text-gray-300">
          Stay updated with what's happening in the industry right now
        </p>
      </div>

      {/* NEWS ITEMS */}
      <div className="space-y-4">
        {news.length > 0 ? (
          news.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6
                            hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20
                            transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    {/* News Title */}
                    <h3 className="text-xl font-bold text-white mb-2
                                 group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h3>

                    {/* News Metadata */}
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>📅 {formatDate(item.date)}</span>
                      <span>🔗 {new URL(item.link).hostname.replace('www.', '')}</span>
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div className="text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </div>
                </div>
              </div>
            </a>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No news available yet</p>
          </div>
        )}
      </div>

      {/* TIP */}
      <div className="bg-blue-900 border border-blue-600 rounded-lg p-6">
        <p className="text-white">
          💡 <strong>Pro tip:</strong> Follow official accounts, research papers on arXiv,
          and tech blogs to stay current with the latest developments.
        </p>
      </div>
    </div>
  );
}
