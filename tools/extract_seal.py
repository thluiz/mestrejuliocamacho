"""Turns a photo of a printed seal into the transparent mask used by the site.

usage: python tools/extract_seal.py <photo> <generation number> [crop fraction, default 0.012]
Needs Pillow and numpy. Crop the photo close to the seal and keep the light even.
"""
import sys

import numpy as np
from PIL import Image, ImageFilter

photo, generation = sys.argv[1], int(sys.argv[2])
crop = float(sys.argv[3]) if len(sys.argv) > 3 else 0.012

green = Image.open(photo).convert("RGB").getchannel("G")
w, h = green.size
green = green.crop((int(w * crop), int(h * crop), int(w * (1 - crop)), int(h * (1 - crop)))).resize((800, 800), Image.LANCZOS)
paper = green.resize((100, 100)).filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.GaussianBlur(10)).resize((800, 800))
ratio = np.asarray(green).astype(float) / np.maximum(np.asarray(paper).astype(float), 1)
alpha = Image.fromarray((np.clip((0.80 - ratio) / 0.14, 0, 1) * 255).astype("uint8")).resize((560, 560), Image.LANCZOS)
seal = Image.new("RGBA", alpha.size, (0, 0, 0, 0))
seal.putalpha(alpha)
seal.save(f"src/assets/seals/{generation}.webp", lossless=True)
print(f"src/assets/seals/{generation}.webp")
