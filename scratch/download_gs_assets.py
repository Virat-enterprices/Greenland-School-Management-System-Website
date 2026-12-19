import os
import urllib.request

BASE_URL = "https://www.greenlandschool.net"
OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "assets", "gs"))

ASSETS = {
    "s1.jpg": "/images/slider/s1.jpg",
    "s2.jpg": "/images/slider/s2.jpg",
    "s3.jpg": "/images/slider/s3.jpg",
    "s4.jpg": "/images/slider/s4.jpg",
    "banner-learning.jpg": "/images/banners/banner-learning.jpg",
    "banner-school-stories.jpg": "/images/banners/banner-school-stories.jpg",
    "school-building-graphic.jpg": "/images/banners/school-building-graphic.jpg",
    "kinder-unit.jpg": "/images/img/Kinder_Unit.jpg",
    "primary-school.jpg": "/images/img/primary_school.jpg",
    "secondary-school.jpg": "/images/img/Secondary_School.jpg",
    "senior-secondary.jpg": "/images/img/Senior_Secondary.jpg",
    "chairman.jpg": "/images/img/chairman.jpg",
    "director.jpg": "/images/img/director_greenland.jpg",
    "principal.jpg": "/images/img/principal_greenland.jpg",
    "admission-img.jpg": "/images/img/admission_img.jpg",
    "gallery-1.jpg": "/images/img/boarding/1.jpg",
    "gallery-2.jpg": "/images/img/boarding/2.jpg",
    "gallery-3.jpg": "/images/img/boarding/3.jpg",
    "gallery-4.jpg": "/images/img/boarding/4.jpg",
    "gallery-5.jpg": "/images/img/boarding/5.jpg",
    "activity-1.jpg": "/images/img/activities/1.jpg",
    "activity-2.jpg": "/images/img/activities/2.jpg",
    "activity-3.jpg": "/images/img/activities/3.jpg",
    "activity-4.jpg": "/images/img/activities/4.jpg",
    "activity-5.jpg": "/images/img/activities/5.jpg",
    "fee-structure.png": "/images/img/Fee-Structure-2025-26.png",
    "cultural-exchange.png": "/media/templates/site/astroid_template_zero/images/cultural-exchange.png",
    "global-comm.png": "/media/templates/site/astroid_template_zero/images/global-comm.png",
    "activities-icon.png": "/media/templates/site/astroid_template_zero/images/activities.png",
}

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    ok = 0
    failed = []
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    for fname, rel_path in ASSETS.items():
        url = BASE_URL + rel_path
        dest = os.path.join(OUT_DIR, fname)
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            ok += 1
            print(f"OK: {fname} ({len(data)} bytes)")
        except Exception as exc:
            failed.append((fname, str(exc)))
            print(f"FAIL: {fname} -> {exc}")
    print(f"Downloaded {ok}/{len(ASSETS)} assets.")
    if failed:
        raise SystemExit(1)

if __name__ == "__main__":
    main()
