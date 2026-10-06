import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


HOST = "127.0.0.1"
PORT = 8000
WEB_DIRECTORY = Path(__file__).resolve().parent


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Serve the student details page.")
    parser.add_argument("--host", default=HOST)
    parser.add_argument("--port", type=int, default=PORT)
    arguments = parser.parse_args()

    handler = partial(SimpleHTTPRequestHandler, directory=str(WEB_DIRECTORY))
    server = ThreadingHTTPServer((arguments.host, arguments.port), handler)
    print(f"Serving {WEB_DIRECTORY} at http://{arguments.host}:{arguments.port}/")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()