import React from 'react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center space-x-3">
        <span className="text-sm bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-full border border-blue-100">
          Admin Mode
        </span>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-800">Store Manager</p>
          <p className="text-xs text-gray-400">admin@techmart.com</p>
        </div>
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
          A
        </div>
      </div>
    </header>
  );
}