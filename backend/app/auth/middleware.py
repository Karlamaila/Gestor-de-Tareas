from functools import wraps
from flask import request, jsonify
from app.extensions import supabase_client
import httpx

# Errores de RED (conexion caida, keep-alive muerto, etc.) que ameritan
# reintentar una vez, porque NO significan que el token sea invalido.
CONNECTION_ERRORS = (httpx.RemoteProtocolError, httpx.ConnectError, httpx.ReadError, httpx.WriteError)


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")

        if not auth_header.startswith("Bearer "):
            print("[token_required] No llego header Authorization con Bearer")
            return jsonify({"error": "Token no proporcionado"}), 401

        token = auth_header.split(" ")[1]

        user = None
        last_error = None

        for intento in range(2):  # 1 intento + 1 reintento si es error de red
            try:
                user_response = supabase_client.auth.get_user(token)
                user = user_response.user
                last_error = None
                break
            except CONNECTION_ERRORS as e:
                last_error = e
                print(f"[token_required] Error de red al validar token (intento {intento + 1}): {type(e).__name__}: {e}")
                continue
            except Exception as e:
                last_error = e
                print(f"[token_required] EXCEPCION al validar token: {type(e).__name__}: {e}")
                break

        if last_error is not None or not user:
            return jsonify({"error": "Token invalido o expirado"}), 401

        request.user = user
        return f(*args, **kwargs)
    return decorated