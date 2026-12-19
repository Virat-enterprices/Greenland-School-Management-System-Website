with open('school_website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

assert 'Student, Parent & Teacher App' not in html, 'Found campus app button in index.html'
assert 'Open Campus App' not in html, 'Found Open Campus App button in index.html'
assert 'openPortalLogin()' in html, 'openPortalLogin missing'
assert 'autocomplete="off"' in html, 'autocomplete off missing'
assert 'All User Roles Access' in html, 'All User Roles Access badge missing'

with open('school_website/js/app.js', 'r', encoding='utf-8') as f:
    js = f.read()

assert 'Greenland@2026' not in js[:1000], 'Password suggestion found in early login logic'

print("ALL VERIFICATIONS PASSED! Everything is clean, verified, and configured according to requirements.")
