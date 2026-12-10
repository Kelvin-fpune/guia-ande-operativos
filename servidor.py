"""Servidor local de la guia de estudio.

Sirve index.html y guarda el progreso en progreso.json, en esta misma carpeta.
Uso: doble clic en "Abrir guia.bat"  (o:  python servidor.py)
Solo escucha en 127.0.0.1: no es accesible desde otras computadoras.
"""
import json
import os
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

CARPETA = os.path.dirname(os.path.abspath(__file__))
ARCHIVO = os.path.join(CARPETA, "progreso.json")
CANDADO = threading.Lock()


class Manejador(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=CARPETA, **k)

    def log_message(self, *a):
        pass

    def _json(self, codigo, cuerpo):
        datos = json.dumps(cuerpo, ensure_ascii=False).encode("utf-8")
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(datos)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(datos)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self.path.split("?")[0] == "/api/progreso":
            with CANDADO:
                try:
                    with open(ARCHIVO, encoding="utf-8") as f:
                        self._json(200, json.load(f))
                except FileNotFoundError:
                    self._json(200, {})
                except Exception as e:
                    self._json(500, {"error": str(e)})
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/progreso":
            self._json(404, {"error": "no existe"})
            return
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if n > 5_000_000:
                raise ValueError("demasiado grande")
            datos = json.loads(self.rfile.read(n).decode("utf-8"))
            if not isinstance(datos, dict):
                raise ValueError("formato invalido")
            with CANDADO:
                tmp = ARCHIVO + ".tmp"
                with open(tmp, "w", encoding="utf-8") as f:
                    json.dump(datos, f, ensure_ascii=False, indent=1)
                os.replace(tmp, ARCHIVO)
            self._json(200, {"ok": True})
        except Exception as e:
            self._json(400, {"error": str(e)})


def main():
    servidor = None
    for puerto in range(8765, 8785):
        try:
            servidor = ThreadingHTTPServer(("127.0.0.1", puerto), Manejador)
            break
        except OSError:
            continue
    if servidor is None:
        print("No se pudo abrir ningun puerto entre 8765 y 8784.")
        sys.exit(1)
    url = "http://127.0.0.1:%d/index.html" % servidor.server_address[1]
    print("Guia de estudio abierta en", url)
    print("El progreso se guarda en", ARCHIVO)
    print("Deja esta ventana abierta mientras estudias. Para salir: Ctrl+C o cerrala.")
    if "--sin-navegador" not in sys.argv:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
