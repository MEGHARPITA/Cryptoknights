import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  // Temporary mock data until backend is ready

  setLogs([
    {
      id: 1,
      action: "Image Uploaded",
      ip: "192.168.1.10",
      timestamp: "2026-07-04 10:30 AM",
      details: "secret-image-1.png uploaded"
    },
    {
      id: 2,
      action: "Share Downloaded",
      ip: "192.168.1.20",
      timestamp: "2026-07-04 11:00 AM",
      details: "Receiver downloaded Share 2"
    },
    {
      id: 3,
      action: "Image Reconstructed",
      ip: "192.168.1.10",
      timestamp: "2026-07-04 11:45 AM",
      details: "medical-report.png reconstructed"
    }
  ]);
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
        {logs.length === 0 ? (
  <div className="text-slate-400 text-center py-10">
    No audit logs available.
  </div>
) : (
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="border-b border-slate-700">
          <th className="py-3 px-4">Action</th>
          <th className="py-3 px-4">IP Address</th>
          <th className="py-3 px-4">Timestamp</th>
          <th className="py-3 px-4">Details</th>
        </tr>
      </thead>

      <tbody>
        {logs.map((log) => (
          <tr
            key={log.id}
            className="border-b border-slate-700 hover:bg-slate-700/40"
          >
            <td className="py-3 px-4">{log.action}</td>
            <td className="py-3 px-4">{log.ip}</td>
            <td className="py-3 px-4">{log.timestamp}</td>
            <td className="py-3 px-4">{log.details}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
      </section>
    </div>
  );
}
