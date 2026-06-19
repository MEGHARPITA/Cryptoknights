# Environment Setup Guide

This guide details the instructions to set up the local development environment for the CryptoKnights application, including dependencies, configuration, and services.

---

## 🛠️ Prerequisites

Ensure you have the following installed on your system:
1. **Python** (version 3.10+ recommended)
2. **Node.js** (version 18+ recommended)
3. **MongoDB** (local community server running on port 27017 or a MongoDB Atlas URI)

---

## ⚙️ Backend Setup (Flask)

1. **Navigate to the Backend directory**:
   ```bash
   cd backend
   ```

2. **Create a Virtual Environment**:
   * Windows:
     ```bash
     py -m venv venv
     ```
   * macOS/Linux:
     ```bash
     python3 -m venv venv
     ```

3. **Activate the Virtual Environment**:
   * Windows (Command Prompt):
     ```cmd
     venv\Scripts\activate.bat
     ```
   * Windows (PowerShell):
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   * macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure Environment Variables**:
   * Copy the example environment file:
     ```bash
     cp .env.example .env
     ```
   * Open `.env` and fill out the fields:
     * `SECRET_KEY`: Random string for sessions
     * `JWT_SECRET`: Secure secret for encoding JWTs
     * `MONGO_URI`: `mongodb://localhost:27017`
     * `MASTER_AES_KEY`: Exactly 32-byte hex string (64 characters)

6. **Run the Flask Development Server**:
   ```bash
   python server.py
   ```
   The backend will start on [http://localhost:5000](http://localhost:5000).

---

## 🎨 Frontend Setup (React + Vite)

1. **Navigate to the Frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   * Copy the example environment file:
     ```bash
     cp .env.example .env
     ```
   * Verify that `VITE_API_BASE_URL` points to your backend's API endpoint:
     ```env
     VITE_API_BASE_URL=http://localhost:5000/api
     ```

4. **Run the Vite Development Server**:
   ```bash
   npm run dev
   ```
   The frontend will start on [http://localhost:5173](http://localhost:5173).

---

## 🗄️ Database Setup (MongoDB)

1. Make sure your local MongoDB instance is running:
   * Windows: Check if the service `MongoDB` is running in `services.msc`, or run `mongod` in a separate command line.
2. The database initialization script inside the backend app factory automatically establishes indexes on application launch. No manual schema migration is required.
