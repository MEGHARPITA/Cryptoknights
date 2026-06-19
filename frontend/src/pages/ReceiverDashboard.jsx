import React, { useState, useEffect } from "react";
import api from "../api";

export default function ReceiverDashboard() {
  const [assignedShares, setAssignedShares] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [activeShareId, setActiveShareId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // TODO: Fetch shares assigned to this receiver
    // fetchAssignedShares();
  }, []);

  const handleDownload = (shareId) => {
    // TODO: Trigger share file download from /shares/download/:id
    // This returns the decrypted noise-based share as a PNG
  };

  const handleSubmitShare = async (e) => {
    e.preventDefault();
    if (!selectedFile || !activeShareId) return setError("Please select a file to submit.");
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("share_image", selectedFile);

      // TODO: Submit share back to system
      // await api.post(`/shares/submit/${activeShareId}`, formData, {
      //   headers: { "Content-Type": "multipart/form-data" }
      // });
      // Reset form and refetch
      console.log("Submitting share back for shareId:", activeShareId);
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed. Hash mismatch or invalid upload.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <header className="mb-8 flex justify-between items-center border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Receiver Dashboard
        </h1>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
          className="px-4 py-2 bg-red-600/20 border border-red-500 hover:bg-red-600 hover:text-white rounded-lg text-sm transition"
        >
          Logout
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table/List of Assigned Shares */}
        <section className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Your Assigned Shares</h2>
          {/* TODO: Display list of shares: imageId, x coordinate, status, download/submit buttons */}
        </section>

        {/* Share Submission Portal */}
        <section className="lg:col-span-1 bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Submit Noise Share</h2>
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          {activeShareId ? (
            <form onSubmit={handleSubmitShare} className="space-y-4">
              {/* File upload input and submit buttons */}
              {/* TODO: Add input code */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 rounded-xl font-semibold transition"
              >
                {loading ? "Verifying Hash..." : "Submit & Verify Integrity"}
              </button>
            </form>
          ) : (
            <p className="text-slate-400 text-sm">Select an assigned share from the list to upload and verify it.</p>
          )}
        </section>
      </div>
    </div>
  );
}
