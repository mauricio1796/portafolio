"""Crea un estudio de ejemplo completo en la demo de InsightLab (base insightlab_demo, API en :8001).

Todo es ficticio: población sintética y proveedor de IA de prueba, sin costo. Sirve para que la grabación
del portafolio muestre el flujo de punta a punta sin datos reales.

Uso: python scripts/medios/insightlab_sembrar.py   (con el Python del entorno de InsightLab)
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

import httpx

API = "http://127.0.0.1:8001"
CUENTA = json.loads((Path(__file__).resolve().parents[2] / "medios-crudos" / "insightlab-demo.json").read_text(encoding="utf-8"))
TERMINAL = {"completed", "completed_with_issues", "failed", "stopped_budget", "stopped_policy", "cancelled", "interrupted"}

PREGUNTAS = [
    {"id": "q1", "type": "yes_no", "text": "¿Llevas algún registro de tus gastos?", "variable_name": "registra_gastos",
     "logic": [{"operator": "equals", "value": "no", "action": "skip_to", "target_question_id": "q3"}]},
    {"id": "q2", "type": "multiple_choice", "text": "¿Cómo registras tus gastos hoy?", "variable_name": "metodo_registro",
     "options": [{"label": "Libreta o Excel", "value": "manual"}, {"label": "App del banco", "value": "banco"},
                 {"label": "App de finanzas", "value": "app"}, {"label": "De memoria", "value": "memoria"}]},
    {"id": "q3", "type": "matrix", "text": "¿Qué tan importante es cada función?", "variable_name": "importancia",
     "configuration": {"rows": [{"key": "voz", "label": "Registrar con la voz"}, {"key": "alertas", "label": "Alertas de presupuesto"},
                                {"key": "metas", "label": "Metas de ahorro"}]}},
    {"id": "q4", "type": "likert", "text": "Me cuesta llegar a fin de mes con mi dinero", "variable_name": "dificultad_fin_mes"},
    {"id": "q5", "type": "nps", "text": "¿Qué tan probable es que recomiendes una app que te ayude a ahorrar?", "variable_name": "recomendacion"},
    {"id": "q6", "type": "open_text", "text": "¿Qué te haría usar una app de finanzas todos los días?", "variable_name": "motivacion"},
]


def ok(r: httpx.Response, esperado: int = 200) -> dict:
    if r.status_code != esperado:
        sys.exit(f"{r.request.method} {r.request.url.path} -> {r.status_code}: {r.text[:300]}")
    return r.json() if r.content else {}


def esperar(c: httpx.Client, sim_id: str) -> dict:
    while True:
        s = ok(c.get(f"/api/simulations/{sim_id}"))
        if s["status"] in TERMINAL:
            return s
        time.sleep(1)


def main() -> None:
    c = httpx.Client(base_url=API, timeout=180)
    estado = ok(c.get("/api/auth/status"))
    if estado["setup_required"]:
        ok(c.post("/api/auth/setup", json={"email": CUENTA["correo"], "password": CUENTA["clave"]}), 201)
    else:
        ok(c.post("/api/auth/login", json={"email": CUENTA["correo"], "password": CUENTA["clave"]}))

    proyecto = ok(c.post("/api/projects", json={
        "name": "Hábitos de ahorro de jóvenes en Bogotá",
        "country": "Colombia",
        "description": "Estudio exploratorio con población sintética para validar una app de finanzas personales antes de encuestar a personas reales.",
    }), 201)
    encuesta = ok(c.post("/api/surveys", json={"project_id": proyecto["id"], "title": "Hábitos financieros y apps de ahorro"}), 201)
    ok(c.put(f"/api/surveys/{encuesta['id']}", json={"title": "Hábitos financieros y apps de ahorro", "questions": PREGUNTAS}))
    ok(c.post(f"/api/surveys/{encuesta['id']}/approve", json={}))

    plantilla = ok(c.get("/api/persona-profiles/template"))
    perfil = ok(c.post("/api/persona-profiles", json={"project_id": proyecto["id"], "name": "Jóvenes de 18 a 28 años", "config": plantilla}), 201)
    perfil = ok(c.post("/api/personas/generate", json={"persona_profile_id": perfil["id"], "count": 400, "seed": 2026}))

    modelo = next(m for m in ok(c.get("/api/model-configs")) if m["provider"] == "mock")
    sim = ok(c.post("/api/simulations", json={
        "name": "Simulación base · 400 participantes", "survey_id": encuesta["id"], "persona_profile_id": perfil["id"],
        "model_config_id": modelo["id"], "budget_usd": 0, "seed": 7, "max_concurrency": 20, "estimate_acknowledged": True,
    }), 202)
    final = esperar(c, sim["id"])
    print(f"Simulación: {final['status']} con {final['responses']} respuestas")

    for tipo in ("descriptive",):
        ok(c.post("/api/analytics/run", json={"simulation_id": final["id"], "kind": tipo, "parameters": {}}), 201)
    ok(c.post("/api/reports", json={"project_id": proyecto["id"], "simulation_id": final["id"], "format": "pdf"}), 201)
    print(json.dumps({"proyecto": proyecto["id"], "encuesta": encuesta["id"], "perfil": perfil["id"], "simulacion": final["id"]}))


if __name__ == "__main__":
    main()
