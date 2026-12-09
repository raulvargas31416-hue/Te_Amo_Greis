"""Local test server with HTTP byte ranges for mobile audio.
Run: python servidor_local.py [port]
Use only on a trusted local network; the entire site is available to peers.
"""
import functools
import http.server
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

class MediaHandler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        self._remaining = None
        path = self.translate_path(self.path)
        requested = self.headers.get('Range')
        if not requested or not os.path.isfile(path) or Path(path).suffix.lower() not in ('.mp3', '.m4a', '.ogg', '.wav'):
            return super().send_head()
        f = open(path, 'rb')
        size = os.fstat(f.fileno()).st_size
        m = re.fullmatch(r'bytes=(\d*)-(\d*)', requested.strip())
        if m and (m[1] or m[2]):
            if m[1]:
                start = int(m[1]); end = min(int(m[2]), size - 1) if m[2] else size - 1
            else:
                start = max(0, size - int(m[2])); end = size - 1
            if 0 <= start <= end < size:
                self.send_response(206)
                self.send_header('Content-Type', self.guess_type(path))
                self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
                self.send_header('Content-Length', str(end - start + 1))
                self.send_header('Accept-Ranges', 'bytes')
                self.end_headers()
                f.seek(start); self._remaining = end - start + 1
                return f
        f.close()
        self.send_response(416)
        self.send_header('Content-Range', f'bytes */{size}')
        self.send_header('Content-Length', '0')
        self.end_headers()
        return None

    def end_headers(self):
        if Path(self.translate_path(self.path)).suffix.lower() in ('.mp3', '.m4a', '.ogg', '.wav') and self.headers.get('Range') is None:
            self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def copyfile(self, source, outputfile):
        try:
            if self._remaining is None:
                return super().copyfile(source, outputfile)
            while self._remaining:
                block = source.read(min(self._remaining, 65536))
                if not block: break
                outputfile.write(block)
                self._remaining -= len(block)
        except (BrokenPipeError, ConnectionResetError):
            pass

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f'PC: http://localhost:{port} | Celular: http://IP-DE-TU-PC:{port}', flush=True)
    print('Usar solo en una red Wi-Fi de confianza. Ctrl+C para cerrar.', flush=True)
    http.server.ThreadingHTTPServer(('0.0.0.0', port), functools.partial(MediaHandler, directory=str(ROOT))).serve_forever()
