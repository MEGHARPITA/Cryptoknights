import os
from dotenv import load_dotenv


# Load environment variables from .env file
load_dotenv()

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
class Config:
    """Base configuration class."""
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
    JWT_SECRET = os.getenv("JWT_SECRET", "dev-jwt-secret-key-change-in-production")
    JWT_ACCESS_TOKEN_EXPIRES_DAYS = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRES_DAYS", 7))
    
    # MongoDB configuration
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
    MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "cryptoknights")

    UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
    
    # Cryptography
    # AES key should be 32 bytes for AES-256. 
    # For dev fallback, we use a pre-determined 32-byte key (represented in hex)
    MASTER_AES_KEY_HEX = os.getenv(
        "MASTER_AES_KEY", 
        "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
    )
    
    # Ensure key is valid hex and bytes
    try:
        MASTER_AES_KEY = bytes.fromhex(MASTER_AES_KEY_HEX)
        if len(MASTER_AES_KEY) != 32:
            raise ValueError("AES Master Key must be exactly 32 bytes (64 hex characters)")
    except Exception as e:
        print(f"Warning: Master AES key configuration error: {e}. Falling back to default.")
        MASTER_AES_KEY = b"\x00" * 32
