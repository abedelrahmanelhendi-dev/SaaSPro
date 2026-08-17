import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'auth', or 'dashboard'
  const [isLoginMode, setIsLoginMode] = useState(true);

  if (currentPage === 'auth') {
    return <Auth isLoginMode={isLoginMode} setIsLoginMode={setIsLoginMode} setCurrentPage={setCurrentPage} />;
  }

  if (currentPage === 'dashboard') {
    return <Dashboard setCurrentPage={setCurrentPage} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Navbar setCurrentPage={setCurrentPage} setIsLoginMode={setIsLoginMode} />

      <main className="max-w-6xl mx-auto px-4 pt-16 pb-24 text-center">
        <div className="inline-block mb-4 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold tracking-wide">
          ✨ Trusted by 10,000+ businesses worldwide
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          The All-in-One <br />
          <span className="text-blue-600">SaaS Platform</span> for <br />
          Modern Businesses
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-8">
          Manage your projects, tasks, team, and everything your business needs in one powerful platform.
        </p>

        <div className="flex justify-center space-x-4 mb-16">
          <button 
            onClick={() => { setIsLoginMode(false); setCurrentPage('auth'); }}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition"
          >
            Start Free Trial
          </button>
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="px-6 py-3 bg-white text-slate-700 font-medium rounded-xl border border-slate-200 hover:bg-slate-50 transition"
          >
            View Dashboard Demo
          </button>
        </div>
      </main>
    </div>
  );
}