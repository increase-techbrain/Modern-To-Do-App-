// components/NotFoundPage.jsx
import React from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';

export default function NotFoundPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      
      {/* Header/Branding */}
      <div className="flex items-center gap-3 mb-8">
        <CheckCircle2 className="w-12 h-12 text-blue-600" />
        <span className="text-3xl font-bold text-gray-900">TaskFlow</span>
      </div>

      {/* 404 Content Box */}
      <div className="bg-white rounded-xl shadow-xl p-10 max-w-lg w-full text-center">
        
        <h1 className="text-9xl font-extrabold text-blue-600 mb-4">
          404
        </h1>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Page Not Found
        </h2>
        
        <p className="text-gray-600 mb-8">
          Oops! The page you're looking for might have been moved, deleted, or never existed.
        </p>
        
        <button
          onClick={() => setCurrentPage('landing')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center mx-auto gap-2"
        >
          <ListTodo className="w-5 h-5" />
          Go to Home Page
        </button>
      </div>
    </div>
  );
}