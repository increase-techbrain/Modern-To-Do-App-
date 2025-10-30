
import React from 'react';
import { LogOut, CheckCircle2 } from 'lucide-react';

export default function TodoHeader({ currentUserName, handleLogout, currentDateTime, formatDateTime }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <img src="b.png" alt=""  className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Welcome, <span className="font-semibold">{currentUserName}</span>
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {formatDateTime(currentDateTime)}
        </div>
      </div>
    </header>
  );
}