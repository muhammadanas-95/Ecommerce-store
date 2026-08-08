import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'products-list', name: '📦 View All Products' },
    { id: 'add-product', name: '➕ Add New Product' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full shadow-xl z-20 left-0 top-0">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-extrabold text-blue-400 tracking-wide">Tech Mart</h2>
        <p className="text-xs text-gray-400 font-mono mt-0.5">PRODUCT DASHBOARD</p>
      </div>
      
      <nav className="flex-grow p-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item.name}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <a href="/" className="block text-center text-sm bg-slate-800 hover:bg-slate-700 text-gray-300 py-2.5 rounded-xl font-medium transition-colors">
          🌐 Back to Website
        </a>
      </div>
    </aside>
  );
}