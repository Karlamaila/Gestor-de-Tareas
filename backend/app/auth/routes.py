from flask import Blueprint, jsonify, request
from .middleware import token_required

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")

@auth_bp.route("/me", methods=["GET"])
@token_required
def me():
    user = request.user
    return jsonify({
        "id": user.id,
        "email": user.email
    }), 200
