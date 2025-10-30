// components/TodoStats.jsx
import React from 'react';

export default function TodoState({ completedCount, activeCount, totalCount }) {
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Your Tasks</h2>
          <p className="text-gray-600">
            {completedCount} of {totalCount} completed • {activeCount} active
          </p>
        </div>
        {totalCount > 0 && (
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">
              {completionPercentage}%
            </div>
            <div className="text-sm text-gray-600">Complete</div>
          </div>
        )}
      </div>
      {totalCount > 0 && (
        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      )}
    </div>
  );
}