import React from 'react';

export default function Navbar({ setCurrentPage, setIsLoginMode }) {
  const handleNavClick = (sectionName) => {
    alert(`You clicked on ${sectionName} section! Here you can view details or switch views.`);
  };

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-50 font-sans shadow-sm">
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('landing')}>
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">S</div>
        <span className="text-xl font-bold text-slate-900">SaaSPro</span>
      </div>
      
      <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
        <button onClick={() => handleNavClick('Features')} className="hover:text-blue-600 transition focus:outline-none">Features</button>
        <button onClick={() => handleNavClick('Pricing')} className="hover:text-blue-600 transition focus:outline-none">Pricing</button>
        <button onClick={() => handleNavClick('Solutions')} className="hover:text-blue-600 transition focus:outline-none">Solutions</button>
        <button onClick={() => handleNavClick('Resources')} className="hover:text-blue-600 transition focus:outline-none">Resources</button>
        <button onClick={() => handleNavClick('Company')} className="hover:text-blue-600 transition focus:outline-none">Company</button>
      </nav>

      <div className="flex items-center space-x-4">
        <button 
          onClick={() => { setIsLoginMode(true); setCurrentPage('auth'); }}
          className="text-sm font-medium text-slate-700 hover:text-blue-600 transition"
        >
          Log in
        </button>
        <button 
          onClick={() => { setIsLoginMode(false); setCurrentPage('auth'); }}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-sm"
        >
          Get Started
        </button>
      </div>
    </header>
  );
}