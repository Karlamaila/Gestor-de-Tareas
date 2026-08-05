import os
from pathlib import Path
from dotenv import load_dotenv

# Busca el .env en la carpeta backend/, sin importar desde dónde se ejecute "python run.py"
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


class Config:
    SUPABASE_URL = os.environ.get("SUPABASE_URL")
    SUPABASE_SERVICE_ROLE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
    FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:5173")


if not Config.SUPABASE_URL or not Config.SUPABASE_SERVICE_ROLE_KEY:
    raise RuntimeError(
        "Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY. "
        f"Verifica que exista el archivo .env en: {BASE_DIR}"
    )
