#!/usr/bin/env python3
"""Same-origin contact form handler for anany.io."""

from __future__ import annotations

import json
import os
import re
import subprocess
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

HOST = "127.0.0.1"
PORT = 8765
TO_EMAIL = os.environ.get("CONTACT_TO_EMAIL", "eng.abdelrahman.anany@gmail.com")
FROM_EMAIL = os.environ.get("CONTACT_FROM_EMAIL", "noreply@anany.io")
MAX_NAME = 120
MAX_EMAIL = 200
MAX_MESSAGE = 4000
RATE_WINDOW_SECONDS = 60
RATE_MAX = 5

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
HEADER_UNSAFE_RE = re.compile(r"[\r\n]")

_rate: dict[str, list[float]] = {}


def clean_header(value: str) -> str:
    return HEADER_UNSAFE_RE.sub(" ", value).strip()


def allow_request(ip: str) -> bool:
    now = time.time()
    stamps = [stamp for stamp in _rate.get(ip, []) if now - stamp < RATE_WINDOW_SECONDS]
    if len(stamps) >= RATE_MAX:
        _rate[ip] = stamps
        return False
    stamps.append(now)
    _rate[ip] = stamps
    return True


def send_mail(name: str, reply_to: str, message: str) -> None:
    subject = clean_header(f"New message from {name} via anany.io")
    body = (
        f"Name: {name}\n"
        f"Email: {reply_to}\n\n"
        f"{message}\n"
    )
    payload = (
        f"From: {FROM_EMAIL}\n"
        f"To: {TO_EMAIL}\n"
        f"Reply-To: {reply_to}\n"
        f"Subject: {subject}\n"
        "Content-Type: text/plain; charset=utf-8\n"
        "\n"
        f"{body}"
    ).encode("utf-8")
    result = subprocess.run(
        ["/usr/sbin/sendmail", "-t", "-f", FROM_EMAIL],
        input=payload,
        capture_output=True,
        check=False,
    )
    if result.returncode != 0:
        raise RuntimeError(result.stderr.decode("utf-8", errors="ignore") or "sendmail failed")


class ContactHandler(BaseHTTPRequestHandler):
    server_version = "anany-contact/1.0"

    def log_message(self, format: str, *args) -> None:  # noqa: A003
        return

    def _json(self, status: int, payload: dict) -> None:
        data = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self.send_header("Allow", "POST, OPTIONS")
        self.end_headers()

    def do_POST(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path not in {"/", "/api/contact"}:
            self._json(404, {"ok": False, "error": "Not found"})
            return

        ip = self.headers.get("X-Real-IP") or self.client_address[0]
        if not allow_request(ip):
            self._json(429, {"ok": False, "error": "Please wait a moment before sending again."})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > 20_000:
            self._json(400, {"ok": False, "error": "Invalid request."})
            return

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._json(400, {"ok": False, "error": "Invalid request."})
            return

        if not isinstance(data, dict):
            self._json(400, {"ok": False, "error": "Invalid request."})
            return

        if str(data.get("website") or "").strip():
            self._json(200, {"ok": True})
            return

        name = clean_header(str(data.get("name") or ""))
        email = clean_header(str(data.get("email") or "")).lower()
        message = str(data.get("message") or "").strip()

        if not name or len(name) > MAX_NAME:
            self._json(400, {"ok": False, "error": "Please enter your name."})
            return
        if not EMAIL_RE.match(email) or len(email) > MAX_EMAIL:
            self._json(400, {"ok": False, "error": "Please enter a valid email."})
            return
        if len(message) < 8 or len(message) > MAX_MESSAGE:
            self._json(400, {"ok": False, "error": "Please write a slightly longer message."})
            return

        try:
            send_mail(name, email, message)
        except Exception:
            self._json(500, {"ok": False, "error": "Could not send the message. Please email me directly."})
            return

        self._json(200, {"ok": True})


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), ContactHandler)
    server.serve_forever()
