import React, { useState, useEffect } from "react";
import api from "../api";

export default function CreatorDashboard() {
  const [images, setImages] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [n, setN] = useState(3);
  const [k, setK] = useState(2);
  const [receivers, setReceivers] = useState([]); // List of available receiver users
  const [assignments, setAssignments] = useState({}); // Mapping from share index to receiver userId
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // TODO: Fetch existing uploaded images and list of receivers
    // fetchImages();
    // fetchReceivers();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return setError("Please select an image file.");
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);
      formData.append("n", n);
      formData.append("k", k);
      formData.append("assignments", JSON.stringify(assignments));

      // TODO: Submit upload API request
      // await api.post("/shares/upload", formData, {
      //   headers: { "Content-Type": "multipart/form-data" }
      // });
      // Reset form and fetch updated lists
      console.log("Submit upload:", { n, k, assignments });
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleReconstruct = async (imageId) => {
    try {
      // TODO: Trigger manual reconstruction
      // await api.post(`/shares/reconstruct/${imageId}`);
      // Refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Reconstruction failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <header className="mb-8 flex justify-between items-center border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Creator Dashboard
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
        {/* Upload form section */}
        <section className="lg:col-span-1 bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Upload Secret Image</h2>
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          <form onSubmit={handleUpload} className="space-y-4">
            {/* Image input, N slider, K slider, Receiver maps */}
            {/* TODO: Add input code */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 rounded-xl font-semibold transition"
            >
              {loading ? "Generating Shares..." : "Split & Distribute"}
            </button>
          </form>
        </section>

        {/* Tracks active secrets section */}
        <section className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Active Secret Images</h2>
          {/* TODO: Render list of images with shares status and reconstruct action */}
        </section>
      </div>
    </div>
  );
}
