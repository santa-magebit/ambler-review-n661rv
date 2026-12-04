"""Local preview of _site for the prototype: python3 scripts/serve.py [port] (default 8431).
Like `python3 -m http.server`, but every response says Cache-Control: no-store, so the browser never runs a stale
copy of the scripts or stylesheet after a rebuild."""
import functools, http.server, os, sys

class NoStore(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8431
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_site")
handler = functools.partial(NoStore, directory=root)
http.server.ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
