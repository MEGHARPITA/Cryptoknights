import unittest
import numpy as np
from PIL import Image
import io
import os

# Import modules from services package
from backend.app.services.sharing_service import (
    MULT_TABLE, 
    INV_TABLE, 
    SharingService
)

class TestSharingAlgorithms(unittest.TestCase):
    def setUp(self):
        # Create a basic test image (e.g., a simple 4x4 red block)
        self.original_array = np.zeros((4, 4, 3), dtype=np.uint8)
        self.original_array[:, :] = [255, 0, 0] # Red pixels
        
        # Convert to PNG bytes
        img = Image.fromarray(self.original_array)
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='PNG')
        self.test_image_bytes = img_bytes.getvalue()

    def test_gf256_properties(self):
        """Test that Galois Field arithmetic properties hold."""
        # 1. Identity multiplication: a * 1 = a
        for a in range(256):
            self.assertEqual(MULT_TABLE[a, 1], a)
            
        # 2. Multiplication by zero: a * 0 = 0
        for a in range(256):
            self.assertEqual(MULT_TABLE[a, 0], 0)
            
        # 3. Multiplicative inverse: a * inv(a) = 1 (for a != 0)
        for a in range(1, 256):
            inv_a = INV_TABLE[a]
            self.assertEqual(MULT_TABLE[a, inv_a], 1)

    def test_crypto_aes(self):
        """Test AES-256-GCM encryption and decryption."""
        key = os.urandom(32) # 256-bit key
        data = b"Highly confidential secret image share data"
        
        enc_data = SharingService.encrypt_share(data, key)
        dec_data = SharingService.decrypt_share(enc_data, key)
        
        self.assertEqual(data, dec_data)
        self.assertNotEqual(data, enc_data)

    def test_crypto_hash(self):
        """Test SHA-256 hashing."""
        data = b"Secret data"
        h1 = SharingService.get_sha256_hash(data)
        h2 = SharingService.get_sha256_hash(data)
        
        self.assertEqual(h1, h2)
        # Check standard length
        self.assertEqual(len(h1), 64)

    def test_shamir_split_reconstruction(self):
        """Test splitting and reconstruction of image."""
        # TODO: Implement this test once algorithms are complete
        # 1. Split test image bytes into n=3, k=2 shares
        # 2. Reconstruct using shares 1 and 2
        # 3. Reconstruct using shares 1 and 3
        # 4. Verify reconstructed image is identical to original_array
        # 5. Verify that reconstructing with 1 share (less than k) fails or results in random noise
        pass

if __name__ == "__main__":
    unittest.main()
