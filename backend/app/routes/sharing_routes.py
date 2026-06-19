from flask import Blueprint
from backend.app.controllers.sharing_controller import (
    upload_and_split, 
    fetch_assigned, 
    download_share_image, 
    submit_receiver_share, 
    reconstruct_secret, 
    download_reconstructed_image
)

sharing_bp = Blueprint("sharing", __name__)

# Register HTTP routes and link to sharing controller handlers
sharing_bp.route("/upload", methods=["POST"])(upload_and_split)
sharing_bp.route("/assigned", methods=["GET"])(fetch_assigned)
sharing_bp.route("/download/<share_id>", methods=["GET"])(download_share_image)
sharing_bp.route("/submit/<share_id>", methods=["POST"])(submit_receiver_share)
sharing_bp.route("/reconstruct/<image_id>", methods=["POST"])(reconstruct_secret)
sharing_bp.route("/reconstructed/<image_id>", methods=["GET"])(download_reconstructed_image)
