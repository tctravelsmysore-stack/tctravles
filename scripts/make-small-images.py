"""Makes the 640px phone copy of every photo in public/images. Run after adding or changing a photo.

    python scripts/make-small-images.py   (needs: pip install pillow)
"""
from pathlib import Path

from PIL import Image

PHOTOS = ("fleet-", "place-", "dest-", "hero-", "driver-")
folder = Path(__file__).resolve().parent.parent / "public" / "images"
for file in sorted(folder.glob("*.webp")):
    if file.stem.endswith("-640") or not file.stem.startswith(PHOTOS):
        continue
    image = Image.open(file).convert("RGB")
    image.resize((640, round(image.height * 640 / image.width)), Image.LANCZOS).save(
        folder / f"{file.stem}-640.webp", quality=78, method=6
    )
