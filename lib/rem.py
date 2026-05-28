import os
import json

IMAGE_FOLDER = "../public/stickers/cropped_stickers"
JSON_FILE = "stickers.json"

files = [
    f for f in os.listdir(IMAGE_FOLDER)
    if f.lower().endswith((".png", ".jpg", ".jpeg", ".webp"))
]

new_data = []

for file in files:
    name = os.path.splitext(file)[0]

    new_data.append({
        "name": name,
        "category": "stickers",
        "image": f"cropped_stickers/{file}"
    })

with open(JSON_FILE, "w", encoding="utf-8") as f:
    json.dump(new_data, f, indent=2)

print("stickers.json rebuilt successfully")