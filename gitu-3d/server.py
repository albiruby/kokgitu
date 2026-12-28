"""Server lokal: menyajikan folder ini dan menyimpan hasil render ke preview/."""
import base64
import http.server
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
PORT = 8765
ORIGINS = {None, f"http://localhost:{PORT}", f"http://127.0.0.1:{PORT}"}


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_POST(self):
        name = re.fullmatch(r"/save/([\w-]+)\.(png|mp4)", self.path)
        if not name or self.headers.get("Origin") not in ORIGINS:
            self.send_error(403)
            return
        data = self.rfile.read(int(self.headers["Content-Length"]))
        out = ROOT / "preview"
        out.mkdir(exist_ok=True)
        if name[2] == "png":  # dikirim sebagai data URL
            data = base64.b64decode(data.split(b",", 1)[1])
        (out / f"{name[1]}.{name[2]}").write_bytes(data)
        self.send_response(204)
        self.end_headers()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
