from flask import Blueprint
from backend.app.controllers.logs_controller import fetch_audit_logs

logs_bp = Blueprint("logs", __name__)

# Register HTTP routes and link to logs controller handler
logs_bp.route("/", methods=["GET"])(fetch_audit_logs)
