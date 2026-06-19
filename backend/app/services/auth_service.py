import jwt
import datetime
import bcrypt
from functools import wraps
from flask import request, jsonify, current_app
from backend.app.models.database import db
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
        Validate input, hash password, and insert user into MongoDB.
        """
        # TODO: Implement user registration service
        # 1. Validate role is 'creator' or 'receiver'
        # 2. Check if user already exists
        # 3. Hash password using bcrypt
        # 4. Save user document
        # 5. Log activity
        pass

    @staticmethod
    def login(email, password):
        """
        Authenticate email/password, issue JWT token.
        """
        # TODO: Implement user login service
        # 1. Find user by email
        # 2. Compare password with hash
        # 3. Generate token using jwt.encode
        # 4. Log activity
        # 5. Return dict with token and user details
        pass
