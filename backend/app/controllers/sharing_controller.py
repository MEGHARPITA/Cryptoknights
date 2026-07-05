from flask import request, jsonify, send_file
from app.services.auth_service import token_required, role_required
from app.services.sharing_service import SharingService
import io

from flask import request, jsonify
from app.services.auth_service import token_required, role_required
from app.services.sharing_service import SharingService


@token_required
@role_required(["creator"])
def upload_and_split(current_user):

    if "image" not in request.files:
        return jsonify({
            "message": "No image uploaded."
        }), 400

    image = request.files["image"]

    n = int(request.form.get("n"))
    k = int(request.form.get("k"))

    assignments = request.form.get("assignments")

    result = SharingService.split_and_assign(
        image,
        n,
        k,
        assignments,
        str(current_user["_id"])
    )

    if result["success"]:
        return jsonify(result), 201

    return jsonify(result), 400


@token_required
@role_required(["creator"])
def fetch_creator_images(current_user):

    images = SharingService.get_creator_images(
        str(current_user["_id"])
    )

    return jsonify(images), 200

@token_required
@role_required(["receiver"])
def fetch_assigned(current_user):

    shares = SharingService.get_assigned_shares(
        str(current_user["_id"])
    )

    return jsonify(shares), 200


@token_required
def download_share_image(current_user, share_id):

    file_path = SharingService.decrypt_and_get_share(
        share_id,
        str(current_user["_id"])
    )

    if file_path is None:
        return jsonify({
            "message": "Share not found."
        }), 404

    return send_file(
        file_path,
        as_attachment=True
    )

@token_required
@role_required(["receiver"])
def submit_receiver_share(current_user, share_id):

    if "share_image" not in request.files:
        return jsonify({
            "message": "No file uploaded."
        }), 400

    file = request.files["share_image"]

    success = SharingService.verify_and_submit_share(
        share_id,
        file,
        str(current_user["_id"])
    )

    if not success:
        return jsonify({
            "message": "Share not found."
        }), 404

    return jsonify({
        "message": "Share submitted successfully."
    }), 200

@token_required
@role_required(["creator"])
def reconstruct_secret(current_user, image_id):

    result = SharingService.reconstruct_secret(
        image_id,
        str(current_user["_id"])
    )

    if result is None:
        return jsonify({
            "message": "Image not found."
        }), 404

    if result is False:
        return jsonify({
            "message": "Not enough submitted shares."
        }), 400

    return send_file(
        result,
        as_attachment=True,
        download_name="reconstructed_image.png"
    )

@token_required
@role_required(["creator"])
def download_reconstructed_image(current_user, image_id):
    """
    Handle request to download reconstructed image file.
    """
    # TODO: Call SharingService.get_reconstructed_image(image_id, creator_id)
    return jsonify({"message": "Download reconstructed image controller boilerplate"}), 501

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

