# Testing Guide

This document describes how to execute automated tests and conduct manual security testing for the CryptoKnights application.

---

## 🧪 Automated Tests (Unit Tests)

We use Python's built-in `unittest` framework to verify mathematical and cryptographic functions. The tests are located in [test_algorithms.py](file:///b:/projects/Personal%20Projects/cryptoknights/backend/tests/test_algorithms.py).

### 1. Activating Virtual Environment
Ensure your virtual environment is active:
* Windows:
  ```bash
  .\backend\venv\Scripts\Activate.ps1
  ```
* macOS/Linux:
  ```bash
  source backend/venv/bin/activate
  ```

### 2. Running the Test Suite
From the root of the workspace, run the following command (with python path set to include the workspace directory):
```bash
$env:PYTHONPATH="."
python backend/tests/test_algorithms.py
```
Or simply run it from the backend directory:
```bash
cd backend
python -m unittest discover -s tests -p "test_*.py"
```

### 3. Test Cases Covered
- **Galois Field properties**: Verifies identity elements, multiplication by zero, and correct implementation of inverse tables.
- **AES Cryptography**: Verifies that encrypting and decrypting with the same key returns the exact original bytes and that ciphertexts are non-identical.
- **SHA-256 Hashing**: Verifies that hashes are consistent and match standard lengths.
- **Secret Image Sharing**: Validates that splitting an image and reconstructing it with $\ge k$ shares restores the image pixel-for-pixel, whereas $< k$ shares results in reconstruction failure or noise.

---

## 🕵️ Manual Security & Verification Plan

### 1. JWT Authentication & Role Check
- Try requesting Creator endpoints (e.g., `POST /api/shares/upload`) with a token corresponding to a Receiver role. The API should return `403 Forbidden`.
- Try making requests with no `Authorization` header. The API should return `401 Unauthorized`.
- Try modifying a valid JWT signature. The API should detect token tampering and reject the request with `401 Unauthorized`.

### 2. Share Integrity Validation
- Log in as a Receiver and download your assigned noise share.
- Try uploading a different image (or the same image with a single pixel color modified) to `POST /api/shares/submit/<share_id>`.
- The system should return `400 Bad Request` citing "Hash mismatch. The uploaded file has been altered."
- Upload the original, unaltered noise share. The system should return `200 OK` and update status to `submitted`.

### 3. Replay Protection
- Verify that once a share is marked `submitted` and `verified`, duplicate submissions are rejected or correctly handled.

### 4. Threshold Limits Verification
- Upload an image with $n=3, k=2$.
- Verify that if 0 or 1 share is submitted, the Creator Dashboard does not show a "Reconstruct" button, and manual calls to `/api/shares/reconstruct/<image_id>` fail with `400 Bad Request` indicating insufficient shares.
- Submit the second share. The reconstruction should succeed immediately.
