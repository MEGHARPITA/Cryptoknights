import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("receiver"); // creator or receiver
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        const response = await api.post("/auth/register", {
            name,
            email,
            password,
            role,
        });

        console.log(response.data);

        alert("Registration Successful!");

        navigate("/login");
    } catch (err) {
        setError(
            err.response?.data?.message || "Registration failed."
        );
    } finally {
        setLoading(false);
    }
};

  return (
    <>
      <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
        Create Account
      </h2>
      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 rounded-lg p-3 text-sm mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
  <label className="block text-sm font-medium text-slate-300 mb-2">
    Full Name
  </label>

  <input
    type="text"
    placeholder="Enter your full name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>

<div>
  <label className="block text-sm font-medium text-slate-300 mb-2">
    Email
  </label>

  <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>

<div>
  <label className="block text-sm font-medium text-slate-300 mb-2">
    Password
  </label>

  <input
    type="password"
    placeholder="Create a password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>

<div>
  <label className="block text-sm font-medium text-slate-300 mb-2">
    Select Role
  </label>

  <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="receiver">Receiver</option>
    <option value="creator">Creator</option>
  </select>
</div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-xl font-semibold shadow-lg hover:shadow-indigo-500/20 transition duration-300"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      <p className="text-center text-sm text-slate-400 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-400 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
