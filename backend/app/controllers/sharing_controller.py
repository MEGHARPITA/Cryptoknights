from flask import request, jsonify, send_file
from backend.app.services.auth_service import token_required, role_required
from backend.app.services.sharing_service import SharingService
import io

@token_required
@role_required(["creator"])
def upload_and_split(current_user):
    """
    Handle original image upload, parameter setting, and share generation.
    """
    # TODO: Implement file and parameter parsing
    # Call SharingService.split_and_assign(file, n, k, assignments, creator_id)
    return jsonify({"message": "Upload and split controller boilerplate"}), 501

@token_required
@role_required(["receiver"])
def fetch_assigned(current_user):
    """
    Handle fetching assigned shares list for logged in receiver.
    """
    # TODO: Fetch shares assigned to current_user
    # Call SharingService.get_assigned_shares(receiver_id)
    return jsonify({"message": "Fetch assigned shares controller boilerplate"}), 501

@token_required
def download_share_image(current_user, share_id):
    """
    Handle downloading a decrypted noise share image as PNG.
    """
    # TODO: Implement download verification and file response
    # Call SharingService.decrypt_and_get_share(share_id, current_user)
    return jsonify({"message": "Download share image controller boilerplate"}), 501

@token_required
@role_required(["receiver"])
def submit_receiver_share(current_user, share_id):
    """
    Handle verifying and submitting a receiver's noise share.
    """
    # TODO: Handle file upload parsing, hash validation
    # Call SharingService.verify_and_submit_share(share_id, file_bytes, receiver_id)
    return jsonify({"message": "Submit receiver share controller boilerplate"}), 501

@token_required
@role_required(["creator"])
def reconstruct_secret(current_user, image_id):
    """
    Handle request to reconstruct original image.
    """
    # TODO: Call SharingService.reconstruct_image(image_id, creator_id)
    return jsonify({"message": "Reconstruct secret controller boilerplate"}), 501

@token_required
@role_required(["creator"])
def download_reconstructed_image(current_user, image_id):
    """
    Handle request to download reconstructed image file.
    """
    # TODO: Call SharingService.get_reconstructed_image(image_id, creator_id)
    return jsonify({"message": "Download reconstructed image controller boilerplate"}), 501
