import React, { useState, useEffect } from "react";
import api from "../api";

export default function AdminLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Fetch system logs from /logs
    // fetchLogs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <header className="mb-8 flex justify-between items-center border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          System Audit Logs
        </h1>
        <button
          onClick={() => {
            window.history.back();
          }}
          className="px-4 py-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-lg text-sm transition"
        >
          Back
        </button>
      </header>

      <section className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-4">Audit Trail</h2>
        {/* TODO: Display table of system logs with actions, IP address, timestamp, details */}
      </section>
    </div>
  );
}
