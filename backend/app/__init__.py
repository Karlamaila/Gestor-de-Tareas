from flask import Flask
from flask_cors import CORS
from .config import Config
from .auth.routes import auth_bp
from .tasks.routes import tasks_bp
from .categories.routes import categories_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, origins=[Config.FRONTEND_URL])

    @app.after_request
    def no_cache(response):
        # Evita que el navegador cachee respuestas de la API por URL.
        # Sin esto, dos usuarios distintos pidiendo GET /tasks pueden
        # terminar viendo la respuesta cacheada del otro.
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
        return response

    app.register_blueprint(auth_bp)
    app.register_blueprint(tasks_bp)
    app.register_blueprint(categories_bp)

    @app.route("/")
    def index():
        return {"status": "Backend funcionando"}

    return app