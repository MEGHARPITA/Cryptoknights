import numpy as np
from PIL import Image
import io
import os
import hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from backend.app.models.database import db
from bson import ObjectId
from datetime import datetime

# =====================================================================
# Galois Field GF(256) Arithmetic Precomputations
# =====================================================================
MULT_TABLE = np.zeros((256, 256), dtype=np.uint8)
INV_TABLE = np.zeros(256, dtype=np.uint8)

def gf_mul(a: int, b: int) -> int:
    p = 0
    for _ in range(8):
        if b & 1:
            p ^= a
        hi_bit_set = a & 0x80
        a <<= 1
        if hi_bit_set:
            a ^= 0x11B
        b >>= 1
    return p & 0xFF

def init_gf_tables():
    global MULT_TABLE, INV_TABLE
    for a in range(256):
        for b in range(256):
            MULT_TABLE[a, b] = gf_mul(a, b)
    for a in range(1, 256):
        for b in range(1, 256):
            if MULT_TABLE[a, b] == 1:
                INV_TABLE[a] = b
                break

init_gf_tables()


class SharingService:
    # =================================================================
    # Core Mathematical SSS Algorithms
    # =================================================================
    @staticmethod
    def split_image(image_bytes: bytes, n: int, k: int) -> list:
        """
        Splits original image bytes into n noise shares under k-threshold.
        Returns: list of dicts: [{'x': int, 'png_bytes': bytes}]
        """
        # TODO: Implement Shamir's Secret Sharing split logic on pixel matrix
        return []

    @staticmethod
    def reconstruct_image(shares_list: list, coordinates: list, k: int) -> bytes:
        """
        Reconstructs original image bytes from k shares.
        """
        # TODO: Implement Lagrange Interpolation at x=0
        return b""

    # =================================================================
    # Cryptographic Helpers
    # =================================================================
    @staticmethod
    def get_sha256_hash(data: bytes) -> str:
        """Calculate SHA-256 hex digest."""
        sha256 = hashlib.sha256()
        sha256.update(data)
        return sha256.hexdigest()

    @staticmethod
    def encrypt_share(data: bytes, key: bytes) -> bytes:
        """Encrypt bytes using AES-256-GCM."""
        aesgcm = AESGCM(key)
        iv = os.urandom(12)
        ciphertext = aesgcm.encrypt(iv, data, None)
        return iv + ciphertext

    @staticmethod
    def decrypt_share(enc_data: bytes, key: bytes) -> bytes:
        """Decrypt bytes using AES-256-GCM."""
        aesgcm = AESGCM(key)
        iv = enc_data[:12]
        ciphertext = enc_data[12:]
        return aesgcm.decrypt(iv, ciphertext, None)

    # =================================================================
    # Database Workflows
    # =================================================================
    @staticmethod
    def split_and_assign(file, n: int, k: int, assignments: dict, creator_id: str):
        """
        Creator workflow: Split, encrypt, store in DB, assign to receivers.
        """
        # TODO: Implement database insert and encryption sequence
        pass

    @staticmethod
    def get_assigned_shares(receiver_id: str) -> list:
        """
        Receiver workflow: Fetch active assignments list.
        """
        # TODO: Query DB for assigned shares
        return []

    @staticmethod
    def decrypt_and_get_share(share_id: str, current_user) -> tuple:
        """
        Download workflow: Fetch share from DB, verify access, decrypt, return bytes.
        """
        # TODO: Implement DB query, permission verification, decryption
        return b"", "filename.png"

    @staticmethod
    def verify_and_submit_share(share_id: str, uploaded_bytes: bytes, receiver_id: str):
        """
        Verification workflow: Calculate hash of upload, compare with DB record.
        """
        # TODO: Implement integrity hash verification
        pass

    @staticmethod
    def reconstruct_secret(image_id: str, creator_id: str):
        """
        Reconstruction workflow: Check k threshold, decrypt shares, reconstruct image.
        """
        # TODO: Implement reconstruction flow
        pass
