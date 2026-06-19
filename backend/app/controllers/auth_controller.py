from flask import request, jsonify
from backend.app.services.auth_service import AuthService, token_required, role_required
import logging

def register_user():
    """
    Handle HTTP request to register a new user.
    """
    # TODO: Implement request handling
    # 1. Parse JSON body
    # 2. Call AuthService.register(name, email, password, role)
    # 3. Return response with suitable status code (201 Created)
    return jsonify({"message": "Registration controller boilerplate"}), 501

def login_user():
    """
    Handle HTTP request to login a user and issue JWT.
    """
    # TODO: Implement request handling
    # 1. Parse JSON body
    # 2. Call AuthService.login(email, password)
    # 3. Return response containing token and user details
    return jsonify({"message": "Login controller boilerplate"}), 501

@token_required
def get_profile(current_user):
    """
    Handle HTTP request to fetch current authenticated user profile.
    """
    # Profile information is formatted and returned
    return jsonify({
        "id": str(current_user["_id"]),
        "name": current_user["name"],
        "email": current_user["email"],
        "role": current_user["role"]
    }), 200
