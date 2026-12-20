#!/usr/bin/env python3
"""Lee el parte HTML público de Grandvalira. Nunca inventa estados ni fechas."""
import json
from html import unescape
import re
import urllib.request
import time
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

URL = "https://www.grandvalira.com/es/estacion/estado-pistas"
OUTPUT = Path("datos/estado-pistas.json")

class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.hidden = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.hidden += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.hidden:
            self.hidden -= 1
    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)

def match_pair(text, label):
    m = re.search(label + r"\s*(\d+)\s*/\s*(\d+)", text, re.I)
    return {"open": int(m.group(1)), "total": int(m.group(2))} if m else None

def extract_items(page):
    """Read explicit per-item status within each sector's public report."""
    items = []
    sections = re.split(r'<div[^>]*class="board-pane board-pane--type-details[^"]*"[^>]*>', page)
    for section in sections:
        progress = re.search(r'id="(slopes|facilities)-progress_([a-z-]+)"', section)
        if not progress:
            continue
        group, sector = progress.groups()
        kind = "run" if group == "slopes" else "lift"
        for badge in re.split(r'<div[^>]*class="badge [^"]*"[^>]*>', section)[1:]:
            badge = badge.split("</div>", 1)[0]
            name = re.search(r'<span class="badge__label">([^<]+)</span>', badge)
            label = re.search(r'class="badge__icon[^"]*"[^>]*aria-label="([^"]+)"', badge)
            if not name or not label:
                continue
            category, separator, status = unescape(label[1]).partition(" - ")
            if not separator or (kind == "run") != category.startswith("Pista "):
                continue
            if kind == "lift" and category not in {"Tapiz", "Telecabina", "Telecuerda", "Telesilla", "Telesquí"}:
                continue
            items.append({"name": unescape(name[1]).strip(), "sector": sector,
                          "kind": kind, "category": category, "status": status})
    return items

# Cada dirección se valida por separado; no inferir el estado de la inversa.
CONNECTION_PAIRS = {
    ("Encamp", "Grau Roig"), ("Encamp", "Peretol"), ("Encamp", "Soldeu"),
    ("Canillo", "El Tarter"), ("El Tarter", "Canillo"), ("El Tarter", "Encamp"),
    ("El Tarter", "Soldeu"), ("Soldeu", "El Tarter"), ("Soldeu", "Encamp"),
    ("Peretol", "Encamp"), ("Grau Roig", "Encamp"), ("Grau Roig", "Pas de la Casa"),
    ("Grau Roig", "Peretol"), ("Pas de la Casa", "Grau Roig"),
}

def extract_connections(page, summary):
    heading = re.search(r'<h2\b[^>]*>\s*Enlaces entre sectores\s*</h2>', page, re.I)
    if not heading or not summary or summary["total"] != len(CONNECTION_PAIRS):
        raise ValueError("Sección o contador de enlaces no reconocido")
    # El nombre y aria-label están presentes en el HTML inicial.
    pattern = re.compile(
        r'<div\b[^>]*class="([^"]*\bbadge\b[^"]*)"[^>]*>\s*'
        r'<span\b[^>]*class="badge__label"[^>]*>([^<]+)</span>\s*'
        r'<span\b[^>]*class="badge__icon[^"]*"[^>]*aria-label="([^"]+)"',
        re.I,
    )
    connections, seen = [], set()
    for classes, label, aria_status in pattern.findall(page[heading.end():]):
        pair = tuple(part.strip() for part in unescape(label).split(" - ", 1))
        if pair not in CONNECTION_PAIRS:
            continue
        if pair in seen:
            raise ValueError(f"Enlace duplicado: {pair}")
        colors = set(classes.split())
        state = unescape(aria_status).strip()
        if "badge--bg-color-green" in colors and "badge--bg-color-red" not in colors and state == "Abierto":
            status = "open"
        elif "badge--bg-color-red" in colors and "badge--bg-color-green" not in colors and state == "Cerrado":
            status = "closed"
        elif "badge--bg-color-orange" in colors and not {"badge--bg-color-green", "badge--bg-color-red"} & colors and state == "Previsión de apertura":
            status = "forecast"
        else:
            raise ValueError(f"Estado de enlace no reconocido: {pair}: {classes}, {state}")
        seen.add(pair)
        connections.append({"from": pair[0], "to": pair[1], "status": status})
        if seen == CONNECTION_PAIRS:
            break
    if seen != CONNECTION_PAIRS or sum(c["status"] == "open" for c in connections) != summary["open"]:
        raise ValueError("Los enlaces individuales no coinciden con el contador oficial")
    return connections

def main():
    req = urllib.request.Request(URL + "?_=" + str(int(time.time())), headers={"Cache-Control": "no-cache, no-store, max-age=0", "Pragma": "no-cache", "User-Agent": "MiRefugioIncles/1.0 (+public ski report; contact via website)", "Accept-Language": "es"})
    with urllib.request.urlopen(req, timeout=25) as response:
        page = response.read().decode("utf-8", "replace")
    parser = VisibleText()
    parser.feed(page)
    text = re.sub(r"\s+", " ", " ".join(parser.parts))
    # Solo aceptamos un parte con fecha explícita y magnitudes reconocibles.
    stamp = re.search(r"Última actualización:\s*(?:Lun|Mar|Mié|Mie|Jue|Vie|Sáb|Sab|Dom),?\s*(\d{2}/\d{2}/\d{4})\s*-\s*(\d{2}:\d{2})", text, re.I)
    runs = match_pair(text, r"Pistas")
    lifts = match_pair(text, r"Instalaciones")
    km = match_pair(text, r"Kilómetros esquiables")
    if not stamp or not runs or not lifts or not km:
        raise ValueError("Formato del parte desconocido: se conserva el archivo anterior y NO se publica información inventada")
    from zoneinfo import ZoneInfo
    dt = datetime.strptime(" ".join(stamp.groups()), "%d/%m/%Y %H:%M").replace(tzinfo=ZoneInfo("Europe/Andorra"))
    depth_match = re.search(r"Espesores de nieve\s*\(cm\)\s*(\d+)\s*-\s*(\d+)", text, re.I)
    links = match_pair(text, r"Enlaces")
    sectors = []
    # El encabezado oficial incluye el estado del sector y los contadores.
    for name in ("Encamp", "Canillo", "El Tarter", "Soldeu", "Peretol", "Grau Roig", "Pas de la Casa"):
        prefix = r"(?:El\s+)?" if name == "Pas de la Casa" else ""
        pattern = r"(?<![\w-])" + prefix + re.escape(name) + r"\s+(Parcialmente abierto|Previsión de apertura|En mantenimiento|Abierto|Cerrado)\b"
        match = re.search(pattern, text, re.I)
        states = {"abierto": "open", "cerrado": "closed", "parcialmente abierto": "partial", "previsión de apertura": "forecast", "en mantenimiento": "maintenance"}
        sector = {"name": name, "status": states.get(match.group(1).lower(), "unknown") if match else "unknown"}
        if match:
            details = text[match.end():]
            counters = re.match(r"\s*Instalaciones\s*(\d+)\s*/\s*(\d+).*?\bPistas\s*(\d+)\s*/\s*(\d+)", details, re.I)
            if counters:
                sector["lifts"] = {"open": int(counters[1]), "total": int(counters[2])}
                sector["runs"] = {"open": int(counters[3]), "total": int(counters[4])}
        sectors.append(sector)
    payload = {
        "source": URL,
        "source_last_updated": dt.isoformat(),
        "retrieved_at": datetime.now(timezone.utc).isoformat(),
        "live": True,
        "station": "Grandvalira",
        "summary": {
            "runs": runs, "lifts": lifts,
            "skiable_km": km,
            "snow_depth_cm": {"min": int(depth_match.group(1)), "max": int(depth_match.group(2))} if depth_match else None,
            "links": links,
        },
        "sectors": sectors,
        "items": extract_items(page),
        "connections": extract_connections(page, links),
    }
    if OUTPUT.exists():
        previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        previous_stamp = previous.get("source_last_updated")
        if previous_stamp and dt < datetime.fromisoformat(previous_stamp):
            raise ValueError("Parte anterior al guardado; se conserva el más reciente")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    # Registrar también las consultas exitosas sin cambios del parte.
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Parte obtenido:", payload["source_last_updated"], "(la fuente puede estar desactualizada)")

if __name__ == "__main__":
    main()
