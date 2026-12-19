import io
import json
import os
import sys

# Ensure import path includes school_website
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from server import SchoolHandler

class MockSocket:
    def makefile(self, *args, **kwargs):
        return io.BytesIO()

class DummyHandler(SchoolHandler):
    def __init__(self):
        self.rfile = io.BytesIO()
        self.wfile = io.BytesIO()
        self.headers = {}
        self.client_address = ('127.0.0.1', 8000)
        self.server = None
        self._headers_buffer = []
        self.requestline = 'GET / HTTP/1.1'
        self.request_version = 'HTTP/1.1'

    def setup(self):
        pass

    def finish(self):
        pass

    def log_message(self, format, *args):
        pass

def test_routes():
    print("--- 1. Testing /api/it/export_credentials_excel restrictions ---")
    # A) IT Support caller
    h1 = DummyHandler()
    h1.path = '/api/it/export_credentials_excel?caller_username=GS_itsupport&caller_role=it_admin'
    h1.do_GET()
    out1 = h1.wfile.getvalue().decode('utf-8', errors='ignore')
    print("IT Support Response status line:", out1.splitlines()[0] if out1 else 'empty')
    assert "403" in out1, f"Expected 403 Forbidden for IT Support, got: {out1[:200]}"
    assert "Access Denied" in out1

    # B) Director caller
    h2 = DummyHandler()
    h2.path = '/api/it/export_credentials_excel?caller_username=Owner(Directer)&caller_role=super_admin'
    h2.do_GET()
    out2 = h2.wfile.getvalue()
    header_end = out2.find(b"\r\n\r\n")
    headers_text = out2[:header_end].decode('utf-8', errors='ignore')
    print("Director Response headers:", headers_text.splitlines()[0] if headers_text else 'empty')
    assert "200" in headers_text, f"Expected 200 OK for Director, got: {headers_text}"
    assert "Greenland_School_Master_User_Credentials.xlsx" in headers_text

    print("--- 2. Testing /api/lab/computers IP and PC ID update ---")
    # A) IT Support updating existing computer (e.g. ID 36)
    h3 = DummyHandler()
    h3.path = '/api/lab/computers'
    payload3 = {
        "id": 36,
        "caller_username": "GS_itsupport",
        "caller_role": "it_admin",
        "lab_name": "Computer Lab 1 (Main Lab)",
        "pc_number": "PC-01",
        "ip_address": "192.168.10.155",
        "processor": "Intel Core i5-12400 / 16GB RAM / 512GB SSD",
        "os": "Windows 11 Pro",
        "status": "Working"
    }
    body_bytes = json.dumps(payload3).encode('utf-8')
    h3.rfile = io.BytesIO(body_bytes)
    h3.headers = {'Content-Length': str(len(body_bytes))}
    h3.do_POST()
    out3 = h3.wfile.getvalue().decode('utf-8', errors='ignore')
    print("Lab PC update response:", out3.splitlines()[-1] if out3 else 'empty')
    assert "200" in out3 or '"success": true' in out3.lower()
    assert "192.168.10.155" in out3

    # Check in DB
    import sqlite3
    db_path = os.path.join(os.path.dirname(__file__), "..", "school.db")
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.execute("SELECT ip_address, pc_number FROM lab_computers WHERE id = 36")
    db_row = cur.fetchone()
    print("Updated DB record for ID 36:", db_row)
    assert db_row[0] == "192.168.10.155"
    assert db_row[1] == "PC-01"
    conn.close()

    print("--- 3. Testing /api/notices authorization and circular creation ---")
    # A) Unauthorized teacher caller
    h4 = DummyHandler()
    h4.path = '/api/notices'
    payload4 = {
        "caller_username": "teacher_john",
        "caller_role": "teacher",
        "title": "Unauthorized Notice",
        "content": "This should be blocked",
        "category": "General"
    }
    b4 = json.dumps(payload4).encode('utf-8')
    h4.rfile = io.BytesIO(b4)
    h4.headers = {'Content-Length': str(len(b4))}
    h4.do_POST()
    out4 = h4.wfile.getvalue().decode('utf-8', errors='ignore')
    print("Teacher Notice post status:", out4.splitlines()[0] if out4 else 'empty')
    assert "403" in out4, f"Expected 403 Forbidden for teacher, got: {out4[:200]}"

    # B) Authorized IT Support caller creating notice
    h5 = DummyHandler()
    h5.path = '/api/notices'
    payload5 = {
        "caller_username": "GS_itsupport",
        "caller_role": "it_admin",
        "title": "Annual IT Infrastructure Upgrade Notice",
        "content": "Workstations in Lab 1 and 2 are being updated with new IP scheme and configurations.",
        "category": "Administrative"
    }
    b5 = json.dumps(payload5).encode('utf-8')
    h5.rfile = io.BytesIO(b5)
    h5.headers = {'Content-Length': str(len(b5))}
    h5.do_POST()
    out5 = h5.wfile.getvalue().decode('utf-8', errors='ignore')
    print("IT Support Notice post result:", out5.splitlines()[-1] if out5 else 'empty')
    assert "200" in out5 or '"success": true' in out5.lower()

    # C) Authorized Director caller editing notice
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.execute("SELECT id FROM notices WHERE title = ?", ("Annual IT Infrastructure Upgrade Notice",))
    created_id = cur.fetchone()[0]
    conn.close()

    h6 = DummyHandler()
    h6.path = '/api/notices'
    payload6 = {
        "id": created_id,
        "caller_username": "Owner(Directer)",
        "caller_role": "super_admin",
        "title": "Annual IT Infrastructure Upgrade Notice (Director Approved)",
        "content": "Updated and approved by Executive Director Rajeev Sinha.",
        "category": "Administrative"
    }
    b6 = json.dumps(payload6).encode('utf-8')
    h6.rfile = io.BytesIO(b6)
    h6.headers = {'Content-Length': str(len(b6))}
    h6.do_POST()
    out6 = h6.wfile.getvalue().decode('utf-8', errors='ignore')
    print("Director Notice edit result:", out6.splitlines()[-1] if out6 else 'empty')
    assert "200" in out6 or '"success": true' in out6.lower()

    print("--- 4. Testing /api/notices/delete ---")
    # A) Unauthorized student caller
    h7 = DummyHandler()
    h7.path = '/api/notices/delete'
    payload7 = {
        "id": created_id,
        "caller_username": "student_ali",
        "caller_role": "student"
    }
    b7 = json.dumps(payload7).encode('utf-8')
    h7.rfile = io.BytesIO(b7)
    h7.headers = {'Content-Length': str(len(b7))}
    h7.do_POST()
    out7 = h7.wfile.getvalue().decode('utf-8', errors='ignore')
    assert "403" in out7

    # B) Authorized IT Support deleting notice
    h8 = DummyHandler()
    h8.path = '/api/notices/delete'
    payload8 = {
        "id": created_id,
        "caller_username": "GS_itsupport",
        "caller_role": "it_admin"
    }
    b8 = json.dumps(payload8).encode('utf-8')
    h8.rfile = io.BytesIO(b8)
    h8.headers = {'Content-Length': str(len(b8))}
    h8.do_POST()
    out8 = h8.wfile.getvalue().decode('utf-8', errors='ignore')
    print("Notice deletion result:", out8.splitlines()[-1] if out8 else 'empty')
    assert "200" in out8 or '"success": true' in out8.lower()

    print("\nALL BACKEND TESTS PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    test_routes()
