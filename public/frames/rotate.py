from PIL import Image
from pathlib import Path

folder = Path(".")

for file in folder.glob("*.webp"):
    with Image.open(file) as image:
        rotated = image.rotate(90, expand=True)
        temp_file = file.with_name(file.stem + "_temp.webp")
        rotated.save(temp_file, "WEBP", quality=80)

    temp_file.replace(file)

print("All images rotated 90° to the left.")