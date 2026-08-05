from flask import Blueprint, jsonify, request
from app.extensions import supabase_client
from app.auth.middleware import token_required

categories_bp = Blueprint("categories", __name__, url_prefix="/categories")


@categories_bp.route("", methods=["GET"])
@token_required
def list_categories():
    user_id = request.user.id
    res = (
        supabase_client.table("categories")
        .select("*")
        .eq("user_id", user_id)
        .order("created_at")
        .execute()
    )
    return jsonify(res.data), 200


@categories_bp.route("", methods=["POST"])
@token_required
def create_category():
    user_id = request.user.id
    body = request.get_json(silent=True) or {}
    name = (body.get("name") or "").strip()
    color = body.get("color", "#B08A3E")

    if not name:
        return jsonify({"error": "El nombre de la categoria es obligatorio"}), 400

    res = (
        supabase_client.table("categories")
        .insert({"user_id": user_id, "name": name, "color": color})
        .execute()
    )
    return jsonify(res.data[0]), 201


@categories_bp.route("/<category_id>", methods=["PUT"])
@token_required
def update_category(category_id):
    user_id = request.user.id
    body = request.get_json(silent=True) or {}

    updates = {}
    if "name" in body:
        name = (body["name"] or "").strip()
        if not name:
            return jsonify({"error": "El nombre no puede estar vacio"}), 400
        updates["name"] = name
    if "color" in body:
        updates["color"] = body["color"]

    if not updates:
        return jsonify({"error": "No enviaste ningun cambio"}), 400

    res = (
        supabase_client.table("categories")
        .update(updates)
        .eq("id", category_id)
        .eq("user_id", user_id)
        .execute()
    )

    if not res.data:
        return jsonify({"error": "Categoria no encontrada"}), 404

    return jsonify(res.data[0]), 200


@categories_bp.route("/<category_id>", methods=["DELETE"])
@token_required
def delete_category(category_id):
    user_id = request.user.id

    res = (
        supabase_client.table("categories")
        .delete()
        .eq("id", category_id)
        .eq("user_id", user_id)
        .execute()
    )

    if not res.data:
        return jsonify({"error": "Categoria no encontrada"}), 404

    return jsonify({"success": True}), 200
