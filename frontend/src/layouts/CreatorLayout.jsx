import React from 'react';
import { Outlet } from 'react-router-dom';

export default function CreatorLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-8 flex justify-between items-center shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20">
            C
          </div>
          <span className="text-xl font-bold tracking-wider text-slate-100">CryptoKnights</span>
        </div>
        <nav className="flex space-x-6 text-sm font-medium text-slate-400">
          <a href="/creator" className="hover:text-white transition">Dashboard</a>
          <a href="/logs" className="hover:text-white transition">Audit Logs</a>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="hover:text-white transition text-red-400 hover:text-red-300"
          >
            Logout
          </button>
        </nav>
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} CryptoKnights. All rights reserved.
      </footer>
    </div>
  );
}
