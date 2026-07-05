from flask import request, jsonify
from app.services.auth_service import AuthService, token_required, role_required
import logging

def register_user():
    data = request.get_json()

    if not data:
        return jsonify({
            "message": "No data received."
        }), 400

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    role = data.get("role")

    result = AuthService.register(
        name,
        email,
        password,
        role
    )

    if result["success"]:
        return jsonify(result), 201

    return jsonify(result), 400

def login_user():
    data = request.get_json()

    if not data:
        return jsonify({
            "message": "No data received."
        }), 400

    email = data.get("email")
    password = data.get("password")

    result = AuthService.login(email, password)

    if result["success"]:
        return jsonify(result), 200

    return jsonify(result), 401

from app.models.database import db

def get_receivers():

    receivers = list(
        db.db["users"].find(
            {
                "role": "receiver"
            }
        )
    )

    result = []

    for receiver in receivers:
        result.append({
            "id": str(receiver["_id"]),
            "name": receiver["name"]
        })

    return jsonify(result), 200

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
