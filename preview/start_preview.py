#!/usr/bin/env python3
"""Zero-dependency local preview server for U30Air Theme & 11-page showcase."""

from __future__ import annotations

import functools
import http.server
import mimetypes
import socket
import sys
import webbrowser
from pathlib import Path

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")


def find_free_port(preferred: int = 8090) -> int:
    for port in range(preferred, preferred + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    return 0


def main() -> int:
    root = Path(__file__).resolve().parent
    preferred = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8090
    port = find_free_port(preferred)
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    actual_port = httpd.server_address[1]
    url_showcase = f"http://127.0.0.1:{actual_port}/index.html"
    url_luci = f"http://127.0.0.1:{actual_port}/luci-preview.html"
    print("U30Air 主题本地预览服务已启动：")
    print(f"  1) 11 页完整面板演示：{url_showcase}")
    print(f"  2) OpenWrt LuCI 预览：{url_luci}")
    print("按 Ctrl+C 停止服务。")
    try:
        webbrowser.open(url_luci)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n预览服务已停止。")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
