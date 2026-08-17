import React, { useState } from 'react';

export default function Dashboard({ setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 p-6 hidden md:flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-10 cursor-pointer" onClick={() => setCurrentPage('landing')}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">S</div>
            <span className="text-xl font-bold text-white">SaaSPro</span>
          </div>
          
          <nav className="space-y-2 text-sm">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('projects')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'projects' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Projects
            </button>
            <button 
              onClick={() => setActiveTab('tasks')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Tasks
            </button>
            <button 
              onClick={() => setActiveTab('team')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'team' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Team
            </button>
            <button 
              onClick={() => setActiveTab('messages')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'messages' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Messages
            </button>
            <button 
              onClick={() => setActiveTab('settings')} 
              className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition ${activeTab === 'settings' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
            >
              Settings
            </button>
          </nav>
        </div>

        <button 
          onClick={() => setCurrentPage('landing')}
          className="w-full py-2.5 text-sm bg-slate-900 text-red-400 hover:bg-red-500/10 rounded-xl font-medium transition"
        >
          Log Out
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-white capitalize">{activeTab}</h1>
            <p className="text-sm text-slate-400">Welcome back, Alex! Here's what's happening with your {activeTab} today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">AJ</div>
          </div>
        </header>

        {/* Dynamic Content Based on Active Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400">Total Revenue</span>
                <h3 className="text-2xl font-bold mt-2 text-white">$24,540 <span className="text-xs text-green-400 font-normal">+12.5%</span></h3>
              </div>
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400">Active Projects</span>
                <h3 className="text-2xl font-bold mt-2 text-white">12,540 <span className="text-xs text-green-400 font-normal">+3.2%</span></h3>
              </div>
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400">Total Tasks</span>
                <h3 className="text-2xl font-bold mt-2 text-white">1,240 <span className="text-xs text-green-400 font-normal">+5.0%</span></h3>
              </div>
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400">Conversion Rate</span>
                <h3 className="text-2xl font-bold mt-2 text-white">3.25% <span className="text-xs text-red-400 font-normal">-0.2%</span></h3>
              </div>
            </div>

            {/* Top Projects Section */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-4">Top Projects</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <div>
                    <h4 className="font-semibold text-white">Website Redesign</h4>
                    <p className="text-xs text-slate-400">Recharge the company website</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-green-400">80%</span>
                    <div className="w-24 bg-slate-800 h-2 rounded-full mt-1 overflow-hidden">
                      <div className="bg-green-500 h-full w-[80%]"></div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <div>
                    <h4 className="font-semibold text-white">Mobile App Development</h4>
                    <p className="text-xs text-slate-400">Build cross-platform mobile app</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-blue-400">45%</span>
                    <div className="w-24 bg-slate-800 h-2 rounded-full mt-1 overflow-hidden">
                      <div className="bg-blue-500 h-full w-[45%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'dashboard' && (
          <div className="bg-slate-950 p-12 rounded-2xl border border-slate-800 text-center">
            <h3 className="text-xl font-bold text-white mb-2 capitalize">{activeTab} Management</h3>
            <p className="text-slate-400 text-sm">Here you can manage all your {activeTab} efficiently in one place.</p>
          </div>
        )}
      </main>
    </div>
  );
}