import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function CreatorDashboard() {
  const [images, setImages] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [n, setN] = useState(3);
  const [k, setK] = useState(2);
  const [receivers, setReceivers] = useState([]); // List of available receiver users
  const [assignments, setAssignments] = useState({}); // Mapping from share index to receiver userId
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Temporary mock data until backend is ready

const fetchImages = async () => {

  console.log("fetchImages called");

  try {
    const response = await api.get("/shares/creator-images");

    console.log(response.data);

    setImages(response.data);
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {

  fetchImages();
  fetchReceivers();

}, []);


const fetchReceivers = async () => {
  try {
    const response = await api.get("/auth/receivers");

    console.log("Receivers:", response.data);

    setReceivers(response.data);
  } catch (err) {
    console.log(err);
  }
};

const handleUpload = async (e) => {
    alert("handleUpload started");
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

      alert("About to send API request");

     const response = await api.post(
    "/shares/upload",
    formData,
    {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    }
);

      alert(response.data.message);
      await fetchImages();
      console.log("Submit upload:", { n, k, assignments });
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleReconstruct = async (imageId) => {

    try {

        const response = await api.get(
            `/shares/reconstruct/${imageId}`,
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
            "reconstructed_image.png"
        );

        document.body.appendChild(link);

        link.click();

        link.remove();

    } catch (err) {

        alert(
            err.response?.data?.message ||
            "Reconstruction failed."
        );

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
            <div>
  <label className="block mb-2 font-medium">
    Select Secret Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setSelectedFile(e.target.files[0])}
    className="w-full bg-slate-700 rounded-lg p-2"
  />
</div>

<div>
  <label className="block mb-2 font-medium">
    Number of Shares (N)
  </label>

  <input
    type="number"
    value={n}
    min="2"
    max="10"
    onChange={(e) => setN(e.target.value)}
    className="w-full bg-slate-700 rounded-lg p-2"
  />
</div>

<div>
  <label className="block mb-2 font-medium">
    Threshold (K)
  </label>

  <input
    type="number"
    value={k}
    min="2"
    max={n}
    onChange={(e) => setK(e.target.value)}
    className="w-full bg-slate-700 rounded-lg p-2"
  />
</div>

<div>
  <label className="block mb-2 font-medium">
    Assign Receivers
  </label>

  {[...Array(Number(n))].map((_, index) => (
    <div key={index} className="mb-3">
      <label className="text-sm text-slate-300">
        Share {index + 1}
      </label>

      <select
        className="w-full bg-slate-700 rounded-lg p-2 mt-1"
        value={assignments[index] || ""}
        onChange={(e) =>
          setAssignments({
            ...assignments,
            [index]: e.target.value,
          })
        }
      >
        <option value="">Select Receiver</option>

        {receivers.map((receiver) => (
          <option key={receiver.id} value={receiver.id}>
            {receiver.name}
          </option>
        ))}
      </select>
    </div>
  ))}
</div>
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
          {images.length === 0 ? (
  <div className="text-slate-400 text-center py-10">
    No secret images uploaded yet.
  </div>
) : (
  <div className="space-y-4">
    {images.map((image) => (
      <div
        key={image.id}
        className="bg-slate-700 rounded-lg p-4 flex justify-between items-center"
      >
        <div>
          <p className="font-semibold">{image.filename}</p>
          <p className="text-sm text-slate-400">
            Status: {image.status}
          </p>
        </div>

        <button
          onClick={() => handleReconstruct(image.id)}
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
        >
          Reconstruct
        </button>
      </div>
    ))}
  </div>
)}
        </section>
      </div>
    </div>
  );
}
