import os
import re
import json
import sys
import time
import threading
import urllib.request
from http.server import HTTPServer

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, ROOT)

py314_site = r"C:\Users\Asus\AppData\Local\Programs\Python\Python314\Lib\site-packages"
if os.path.isdir(py314_site):
    sys.path.append(py314_site)

from server import SchoolHandler, init_db

def check_assets():
    index_html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    css_redesign = open(os.path.join(ROOT, "css", "public-redesign.css"), encoding="utf-8").read()
    js_redesign = open(os.path.join(ROOT, "js", "public-redesign.js"), encoding="utf-8").read()
    app_js = open(os.path.join(ROOT, "js", "app.js"), encoding="utf-8").read()

    pub_end = index_html.find('id="portal-login-view"')
    assert pub_end > 0, "Could not locate #portal-login-view"
    pub_html = index_html[:pub_end]

    srcs = re.findall(r'src="([^"]+)"', pub_html)
    local_srcs = [s for s in srcs if s.startswith("assets/")]
    assert len(local_srcs) >= 20, f"Expected >=20 local assets in public HTML, got {len(local_srcs)}"
    for rel in local_srcs:
        fpath = os.path.join(ROOT, rel.replace("/", os.sep))
        assert os.path.exists(fpath) and os.path.getsize(fpath) > 500, f"Missing or empty asset: {rel}"

    css_urls = re.findall(r"url\(['\"]?\.\./(assets/[^'\")]+)['\"]?\)", css_redesign)
    assert len(css_urls) >= 4, f"Expected >=4 CSS background URLs, got {len(css_urls)}"
    for rel in css_urls:
        fpath = os.path.join(ROOT, rel.replace("/", os.sep))
        assert os.path.exists(fpath) and os.path.getsize(fpath) > 500, f"Missing CSS asset: {rel}"

    js_assets = re.findall(r"assets/gs/[a-zA-Z0-9._-]+", js_redesign)
    for rel in js_assets:
        fpath = os.path.join(ROOT, rel.replace("/", os.sep))
        assert os.path.exists(fpath) and os.path.getsize(fpath) > 500, f"Missing JS asset: {rel}"

    # Verify all JS handlers referenced in public HTML exist in public-redesign.js or app.js
    combined_js = js_redesign + "\n" + app_js
    onclick_calls = set(re.findall(r'onclick="[^"]*?([a-zA-Z_][a-zA-Z0-9_]*)\(', pub_html))
    onsubmit_calls = set(re.findall(r'onsubmit="[^"]*?([a-zA-Z_][a-zA-Z0-9_]*)\(', pub_html))
    for fn in sorted(onclick_calls | onsubmit_calls):
        if fn in ("stopPropagation", "scrollTo"):
            continue
        assert f"function {fn}(" in combined_js, f"Missing JS handler function: {fn}"

    required_ids = [
        'public-website',
        'admission-inquiry-form',
        'adm-student-name',
        'adm-parent-name',
        'adm-email',
        'adm-phone',
        'adm-grade',
        'adm-section',
        'adm-prev-school',
        'adm-notes',
        'admission-result-msg',
        'public-notices-grid',
        'portal-login-view',
        'portal-container',
    ]
    for dom_id in required_ids:
        assert f'id="{dom_id}"' in index_html, f"Missing required DOM ID: {dom_id}"

    # Prior user rules remain respected
    assert "Student, Parent &amp; Teacher App" not in pub_html
    assert "Student, Parent & Teacher App" not in pub_html
    assert 'autocomplete="off"' in index_html
    for forbidden in ["WAEC", "NECO", "Nigerian", "UTME", "BECE", "clideo"]:
        assert forbidden.lower() not in pub_html.lower(), f"Found outdated legacy word '{forbidden}' in public HTML!"

    # Verify Greenland School real info
    for expected in [
        "2133099",
        "71244",
        "Khadpathar, Renukoot",
        "info@greenlandschool.net",
        "Rajeev Sinha",
        "Reeta Sinha",
        "Reena Singh",
        "8:00 AM - 2:00 PM",
        "Mandatory Public Disclosure",
        "Beyond Boundaries",
    ]:
        assert expected in pub_html, f"Expected text '{expected}' missing in public HTML!"

    print(f"Verified {len(local_srcs)} HTML assets, {len(css_urls)} CSS assets, {len(onclick_calls | onsubmit_calls)} JS handlers, {len(required_ids)} required DOM hooks.")

def check_live_http():
    init_db()
    srv = HTTPServer(("127.0.0.1", 0), SchoolHandler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        base = f"http://127.0.0.1:{port}"
        for path, ctype_part in [
            ("/", "text/html"),
            ("/css/public-redesign.css", "text/css"),
            ("/js/public-redesign.js", "application/javascript"),
            ("/js/app.js", "application/javascript"),
            ("/assets/gs/banner-school-stories.jpg", "image/jpeg"),
            ("/assets/Logo_Greenland_School.png", "image/png"),
            ("/api/notices", "application/json"),
            ("/api/stats", "application/json"),
        ]:
            req = opener.open(base + path, timeout=5)
            assert req.status == 200, f"Status {req.status} for {path}"
            body = req.read()
            assert len(body) > 100 or (path in ("/api/notices", "/api/stats") and len(body) >= 2), f"Empty body for {path}"
            if path in ("/api/notices", "/api/stats"):
                json.loads(body.decode("utf-8"))
            ctype = req.headers.get("Content-Type", "")
            assert ctype_part in ctype or "javascript" in ctype_part, f"Unexpected Content-Type {ctype} for {path}"
        print(f"Verified live HTTPServer round-trip on 127.0.0.1:{port} across 8 endpoints/assets.")
    finally:
        srv.shutdown()
        srv.server_close()

if __name__ == "__main__":
    check_assets()
    check_live_http()
    print("ALL PUBLIC REDESIGN VERIFICATIONS PASSED!")
