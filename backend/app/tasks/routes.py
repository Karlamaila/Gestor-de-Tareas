from flask import Blueprint, jsonify, request
from app.extensions import supabase_client
from app.auth.middleware import token_required

tasks_bp = Blueprint("tasks", __name__, url_prefix="/tasks")


@tasks_bp.route("", methods=["GET"])
@token_required
def list_tasks():
    user_id = request.user.id
    query = supabase_client.table("tasks").select("*").eq("user_id", user_id)

    status = request.args.get("status")
    if status in ("pendiente", "completada"):
        query = query.eq("status", status)

    category_id = request.args.get("category_id")
    if category_id:
        query = query.eq("category_id", category_id)

    res = query.order("created_at", desc=True).execute()
    return jsonify(res.data), 200


@tasks_bp.route("", methods=["POST"])
@token_required
def create_task():
    user_id = request.user.id
    body = request.get_json(silent=True) or {}
    title = (body.get("title") or "").strip()

    if not title:
        return jsonify({"error": "El titulo es obligatorio"}), 400

    payload = {
        "user_id": user_id,
        "title": title,
        "description": (body.get("description") or "").strip(),
        "status": body.get("status", "pendiente"),
        "category_id": body.get("category_id") or None,
    }

    res = supabase_client.table("tasks").insert(payload).execute()
    return jsonify(res.data[0]), 201


@tasks_bp.route("/<task_id>", methods=["PUT"])
@token_required
def update_task(task_id):
    user_id = request.user.id
    body = request.get_json(silent=True) or {}

    updates = {}
    for field in ("title", "description", "status", "category_id"):
        if field in body:
            updates[field] = body[field]

    if "status" in updates and updates["status"] not in ("pendiente", "completada"):
        return jsonify({"error": "Estado invalido"}), 400

    if not updates:
        return jsonify({"error": "No enviaste ningun cambio"}), 400

    res = (
        supabase_client.table("tasks")
        .update(updates)
        .eq("id", task_id)
        .eq("user_id", user_id)
        .execute()
    )

    if not res.data:
        return jsonify({"error": "Tarea no encontrada"}), 404

    return jsonify(res.data[0]), 200


@tasks_bp.route("/<task_id>", methods=["DELETE"])
@token_required
def delete_task(task_id):
    user_id = request.user.id

    res = (
        supabase_client.table("tasks")
        .delete()
        .eq("id", task_id)
        .eq("user_id", user_id)
        .execute()
    )

    if not res.data:
        return jsonify({"error": "Tarea no encontrada"}), 404

    return jsonify({"success": True}), 200
