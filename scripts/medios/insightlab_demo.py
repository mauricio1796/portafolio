"""Levanta una instancia de demostración de InsightLab AI con una base de datos aparte (insightlab_demo).

Así las grabaciones del portafolio nunca muestran estudios ni respuestas reales: la demo empieza vacía y
usa el proveedor de IA de prueba. Lee la configuración de la propia app sin imprimir ningún valor.

Uso (con el Python del entorno de InsightLab):
  python scripts/medios/insightlab_demo.py iniciar   -> API en :8001 y worker de la demo
  python scripts/medios/insightlab_demo.py detener
"""
import json
import os
import subprocess
import sys
from pathlib import Path

PROYECTO = Path.home() / "OneDrive" / "Desktop" / "Estadisticas con IA" / "insightlab-ai"
BACKEND = PROYECTO / "backend"
BASE = Path(os.environ["LOCALAPPDATA"]) / "InsightLab"
PY = BASE / "venv" / "Scripts" / "python.exe"
ESTADO = BASE / "demo-portafolio.json"
LOGS = BASE / "logs"
NOMBRE_DB = "insightlab_demo"


def entorno_demo() -> dict:
    sys.path.insert(0, str(BACKEND))
    os.chdir(BACKEND)
    from app.core.config import get_settings  # carga el .env de la app
    from sqlalchemy.engine import make_url
    import psycopg

    real = make_url(get_settings().database_url)
    demo = real.set(database=NOMBRE_DB)
    admin = real.set(drivername="postgresql", database="postgres").render_as_string(hide_password=False)
    with psycopg.connect(admin, autocommit=True) as con:
        if not con.execute("select 1 from pg_database where datname = %s", (NOMBRE_DB,)).fetchone():
            con.execute(f'create database "{NOMBRE_DB}"')
    url = demo.render_as_string(hide_password=False)
    return dict(os.environ, DATABASE_URL=url, CELERY_BROKER_URL="sqla+" + url)


def iniciar() -> None:
    env = entorno_demo()
    subprocess.run([str(PY), "-m", "alembic", "upgrade", "head"], cwd=BACKEND, env=env, check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    LOGS.mkdir(parents=True, exist_ok=True)
    flags = subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.DETACHED_PROCESS
    procesos = {}
    for nombre, args in {
        "api": ["-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8001"],
        "worker": ["-m", "celery", "-A", "app.workers.celery_app", "worker", "-P", "threads", "-c", "2", "-Q", "simulations", "-l", "warning"],
    }.items():
        log = open(LOGS / f"demo-{nombre}.log", "w", encoding="utf-8")
        p = subprocess.Popen([str(PY), *args], cwd=BACKEND, env=env, stdout=log, stderr=log, creationflags=flags)
        procesos[nombre] = p.pid
    ESTADO.write_text(json.dumps(procesos))
    print("Demo iniciada: API en http://127.0.0.1:8001")


def detener() -> None:
    if not ESTADO.exists():
        print("La demo no estaba corriendo")
        return
    for nombre, pid in json.loads(ESTADO.read_text()).items():
        subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"{nombre} detenido")
    ESTADO.unlink()


if __name__ == "__main__":
    {"iniciar": iniciar, "detener": detener}[sys.argv[1]]()
