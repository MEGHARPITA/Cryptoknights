import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function ReceiverDashboard() {
  const [assignedShares, setAssignedShares] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [activeShareId, setActiveShareId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const fetchAssignedShares = async () => {
  try {
    const response = await api.get("/shares/assigned");

    console.log(response.data);

    setAssignedShares(response.data);
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchAssignedShares();
}, []);

 const handleDownload = async (shareId) => {

  try {

    const response = await api.get(
      `/shares/download/${shareId}`,
      {
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "share.png"
    );

    document.body.appendChild(link);

    link.click();

    link.remove();

  } catch (err) {

    alert("Download failed.");

    console.log(err);

  }

};

 const handleSubmitShare = async (e) => {
    e.preventDefault();

    if (!selectedFile || !activeShareId) {
        return setError("Please select a file to submit.");
    }

    setError("");
    setLoading(true);

    try {
        const formData = new FormData();

        formData.append("share_image", selectedFile);

        const response = await api.post(
            `/shares/submit/${activeShareId}`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        alert(response.data.message);

        setSelectedFile(null);
        setActiveShareId(null);

        fetchAssignedShares();

    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Verification failed."
        );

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
         {assignedShares.length === 0 ? (
  <div className="text-slate-400 text-center py-10">
    No shares assigned yet.
  </div>
) : (
  <div className="space-y-4">
    {assignedShares.map((share) => (
      <div
        key={share.id}
        className="bg-slate-700 rounded-lg p-4 flex justify-between items-center"
      >
        <div>
          <p className="font-semibold">
            Image ID: {share.imageId}
          </p>

          <p className="text-sm text-slate-300">
            X Coordinate: {share.xCoordinate}
          </p>

          <p className="text-sm text-slate-400">
            Status: {share.status}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleDownload(share.id)}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg"
          >
            Download
          </button>

          <button
            onClick={() => setActiveShareId(share.id)}
            className="bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-lg"
          >
            Submit
          </button>
        </div>
      </div>
    ))}
  </div>
)}
        </section>

        {/* Share Submission Portal */}
        <section className="lg:col-span-1 bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Submit Noise Share</h2>
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          {activeShareId ? (
            <form onSubmit={handleSubmitShare} className="space-y-4">
              {/* File upload input and submit buttons */}
             <div>
  <label className="block mb-2 font-medium">
    Upload Your Share Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setSelectedFile(e.target.files[0])}
    className="w-full bg-slate-700 rounded-lg p-2"
  />
</div>

<div className="bg-slate-700 rounded-lg p-3 text-sm">
  <p>
    <strong>Selected Share ID:</strong> {activeShareId}
  </p>
</div>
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
