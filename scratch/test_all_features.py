import sys
import os
import json
import sqlite3
import urllib.request
import urllib.error

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "school.db")

def test_db_direct():
    print("Testing DB lab_computers & notices schema...")
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    
    # Check lab_computers
    cur.execute("SELECT id, lab_name, pc_number, ip_address, status FROM lab_computers LIMIT 5")
    rows = cur.fetchall()
    print(f"Sample lab computers: {rows}")
    
    # Check notices
    cur.execute("SELECT id, title, category FROM notices ORDER BY id DESC LIMIT 5")
    n_rows = cur.fetchall()
    print(f"Sample notices: {n_rows}")
    conn.close()

def run_tests():
    test_db_direct()

if __name__ == "__main__":
    run_tests()
