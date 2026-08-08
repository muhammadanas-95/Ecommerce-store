import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import ProductsListTab from './Product';
import AddProductTab from './AddProduct';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<string>('products-list');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* 1. SIDEBAR */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* RIGHT SIDE WORKSPACE WORKER */}
      <div className="flex flex-col flex-grow ml-64 min-h-screen">
        
        {/* 2. HEADER */}
        <Header />

        {/* 3. MAIN WORK AREA */}
        <main className="p-6 md:p-8 flex-grow">
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 min-h-[75vh] border border-gray-100">
            {activeTab === 'products-list' ? <ProductsListTab /> : <AddProductTab />}
          </div>
        </main>

        {/* 4. FOOTER */}
        <Footer />

      </div>
    </div>
  );
}