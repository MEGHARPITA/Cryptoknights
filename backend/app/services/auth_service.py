import jwt
import datetime
import bcrypt
from functools import wraps
from flask import request, jsonify, current_app
from app.models.database import db
from bson import ObjectId

# Decorators for route protection (previously in auth/utils.py)
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if "Authorization" in request.headers:
            auth_header = request.headers["Authorization"].split(" ")
            if len(auth_header) == 2 and auth_header[0] == "Bearer":
                token = auth_header[1]
                
        if not token:
            return jsonify({"message": "Token is missing"}), 401
            
        try:
            payload = jwt.decode(token, current_app.config["JWT_SECRET"], algorithms=["HS256"])
            user_id = payload.get("userId")
            user = db.db["users"].find_one({"_id": ObjectId(user_id)})
            if not user:
                return jsonify({"message": "User not found"}), 401
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Token has expired"}), 401
        except Exception:
            return jsonify({"message": "Token is invalid"}), 401
            
        return f(user, *args, **kwargs)
    return decorated

def role_required(allowed_roles: list):
    def decorator(f):
        @wraps(f)
        def decorated(user, *args, **kwargs):
            if user.get("role") not in allowed_roles:
                return jsonify({"message": "Forbidden: unauthorized role"}), 403
            return f(user, *args, **kwargs)
        return decorated
    return decorator


class AuthService:

    @staticmethod
    def register(name, email, password, role):
        """
        Register a new user.
        """

        # Validate role
        if role not in ["creator", "receiver"]:
            return {
                "success": False,
                "message": "Invalid role."
            }

        # Check if email already exists
        existing_user = db.db["users"].find_one({"email": email})

        if existing_user:
            return {
                "success": False,
                "message": "Email already registered."
            }

        # Hash password
        hashed_password = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        # Create user document
        user = {
            "name": name,
            "email": email,
            "password": hashed_password,
            "role": role,
            "createdAt": datetime.datetime.utcnow()
        }

        # Insert user
        result = db.db["users"].insert_one(user)

        return {
            "success": True,
            "message": "Registration successful.",
            "userId": str(result.inserted_id)
        }


    @staticmethod
    def login(email, password):

        user = db.db["users"].find_one({
            "email": email
        })

        if not user:
            return {
                "success": False,
                "message": "Invalid email or password."
            }

        if not bcrypt.checkpw(
            password.encode("utf-8"),
            user["password"].encode("utf-8")
        ):
            return {
                "success": False,
                "message": "Invalid email or password."
            }

        token = jwt.encode(
            {
                "userId": str(user["_id"]),
                "role": user["role"],
                "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)
            },
            current_app.config["JWT_SECRET"],
            algorithm="HS256"
        )

        return {
            "success": True,
            "token": token,
            "user": {
                "id": str(user["_id"]),
                "name": user["name"],
                "email": user["email"],
                "role": user["role"]
            }
        }
