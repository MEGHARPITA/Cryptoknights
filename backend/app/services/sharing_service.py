from flask import current_app
import numpy as np
from PIL import Image
import json
import io
import os
import hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from app.models.database import db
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

    # ===============================================================
    # Secret Sharing (Placeholder)
    # ===============================================================

    @staticmethod
    def split_image(image_bytes: bytes, n: int, k: int):
        return []

    @staticmethod
    def reconstruct_image(shares_list, coordinates, k):
        return b""

    # ===============================================================
    # Crypto Helpers
    # ===============================================================

    @staticmethod
    def get_sha256_hash(data: bytes):
        sha256 = hashlib.sha256()
        sha256.update(data)
        return sha256.hexdigest()

    @staticmethod
    def encrypt_share(data: bytes, key: bytes):
        aesgcm = AESGCM(key)

        iv = os.urandom(12)

        ciphertext = aesgcm.encrypt(iv, data, None)

        return iv + ciphertext

    @staticmethod
    def decrypt_share(enc_data: bytes, key: bytes):
        aesgcm = AESGCM(key)

        iv = enc_data[:12]
        ciphertext = enc_data[12:]

        return aesgcm.decrypt(iv, ciphertext, None)

    # ===============================================================
    # Upload Image
    # ===============================================================

    @staticmethod
    def split_and_assign(file, n, k, assignments, creator_id):

        filename = file.filename

        upload_folder = current_app.config["UPLOAD_FOLDER"]

        os.makedirs(upload_folder, exist_ok=True)

        filepath = os.path.join(upload_folder, filename)

        file.save(filepath)

        image_doc = {
            "filename": filename,
            "filepath": filepath,
            "creatorId": creator_id,
            "n": n,
            "k": k,
            "assignments": assignments,
            "status": "Uploaded",
            "createdAt": datetime.utcnow()
        }

        result = db.db["images"].insert_one(image_doc)

        image_id = str(result.inserted_id)

        assignment_dict = json.loads(assignments)

        for share_no, receiver in assignment_dict.items():

            db.db["shares"].insert_one({
                "imageId": image_id,
                "receiverId": receiver,
                "shareNo": int(share_no) + 1,
                "status": "Pending"
            })

        return {
            "success": True,
            "message": "Image uploaded successfully.",
            "imageId": image_id
        }

    # ===============================================================
    # Receiver
    # ===============================================================

    @staticmethod
    def get_assigned_shares(receiver_id):

        shares = list(
            db.db["shares"].find(
                {
                    "receiverId": receiver_id
                }
            )
        )

        result = []

        for share in shares:

            image = db.db["images"].find_one(
                {
                    "_id": ObjectId(share["imageId"])
                }
            )

            if image is None:
                continue

            result.append({
                "id": str(share["_id"]),
                "imageId": image["filename"],
                "xCoordinate": share["shareNo"],
                "status": share["status"]
            })

        return result

    @staticmethod
    def decrypt_and_get_share(share_id, receiver_id):

     share = db.db["shares"].find_one(
        {
            "_id": ObjectId(share_id),
            "receiverId": receiver_id
        }
    )

     if share is None:
        return None

     image = db.db["images"].find_one(
        {
            "_id": ObjectId(share["imageId"])
        }
    )

     if image is None:
        return None

     return image["filepath"]
    
    @staticmethod
    def verify_and_submit_share(share_id, uploaded_file, receiver_id):

     share = db.db["shares"].find_one({
        "_id": ObjectId(share_id),
        "receiverId": receiver_id
     })

     if share is None:
        return False

     upload_folder = current_app.config["UPLOAD_FOLDER"]

     filename = f"submitted_{share_id}.png"

     save_path = os.path.join(upload_folder, filename)

     uploaded_file.save(save_path)

     db.db["shares"].update_one(
        {"_id": ObjectId(share_id)},
        {
            "$set": {
                "status": "Submitted",
                "submittedFile": save_path
            }
        }
     )

     return True

    # ===============================================================
    # Creator Dashboard
    # ===============================================================

    @staticmethod
    def get_creator_images(creator_id):

        images = list(
            db.db["images"].find(
                {
                    "creatorId": creator_id
                }
            )
        )

        result = []

        for image in images:

            result.append({
                "id": str(image["_id"]),
                "filename": image["filename"],
                "status": image["status"]
            })

        return result

    @staticmethod
    def reconstruct_secret(image_id, creator_id):

     image = db.db["images"].find_one({
        "_id": ObjectId(image_id),
        "creatorId": creator_id
    })

     if image is None:
        return None

     submitted = db.db["shares"].count_documents({
        "imageId": image_id,
        "status": "Submitted"
    })

     if submitted < image["k"]:
        return False

     return image["filepath"]