import React from 'react';

export default function WorkSphereDashboard() {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-xl font-bold border-b border-slate-800">
          WorkSphere
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-4 py-2 rounded bg-slate-800 text-white font-medium">
            Dashboard
          </a>
          <a href="#" className="block px-4 py-2 rounded hover:bg-slate-800 text-slate-300">
            Tenants
          </a>
          <a href="#" className="block px-4 py-2 rounded hover:bg-slate-800 text-slate-300">
            Analytics
          </a>
          <a href="#" className="block px-4 py-2 rounded hover:bg-slate-800 text-slate-300">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-800">Frontend Architecture Module</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-600">Nethra (Admin)</span>
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              N
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500">Active Tenants</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">12</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500">System Status</h3>
              <p className="text-2xl font-bold text-green-600 mt-1">Operational</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500">Assessment Progress</h3>
              <p className="text-2xl font-bold text-blue-600 mt-1">Module 1 / 5</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
            <h2 className="text-lg font-medium text-gray-800 mb-2">Welcome to WorkSphere Assessment</h2>
            <p className="text-gray-600">
              Next.js App Router and Tailwind CSS layout initialized successfully. Ready for role-based component implementation.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}