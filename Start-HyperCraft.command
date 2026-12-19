#!/bin/zsh
cd -- "${0:A:h}" || exit 1
exec python3 - <<'PY'
import errno
import hashlib
import http.client
import http.server
from pathlib import Path
import subprocess
import sys

root = Path.cwd()
instance = hashlib.sha256(str(root).encode()).hexdigest().encode()
status_path = '/__hypercraft_instance__'

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def send_head(self):
        # Other local builds can previously have occupied this port.
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        return super().send_head()

    def do_GET(self):
        if self.path != status_path:
            return super().do_GET()
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain')
        self.send_header('Content-Length', str(len(instance)))
        self.end_headers()
        self.wfile.write(instance)

def existing_shop(port):
    connection = http.client.HTTPConnection('127.0.0.1', port, timeout=0.5)
    try:
        connection.request('GET', status_path)
        response = connection.getresponse()
        return response.status == 200 and response.read(len(instance) + 1) == instance
    except (OSError, http.client.HTTPException):
        return False
    finally:
        connection.close()

def open_shop(port):
    url = f'http://127.0.0.1:{port}/HTML/Index.html'
    print(url, flush=True)
    subprocess.run(['open', url], check=False)

# Browser storage belongs to the address, including the port.
port = 18465
try:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler)
except OSError as exc:
    if exc.errno != errno.EADDRINUSE:
        raise
    if existing_shop(port):
        open_shop(port)
        sys.exit(0)
    sys.exit(f'Port {port} is already in use by a different server. Close that server and relaunch.')
with server:
    print('Leave this window open while shopping.', flush=True)
    open_shop(port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
