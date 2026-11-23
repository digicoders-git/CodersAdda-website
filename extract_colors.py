from PIL import Image
from collections import Counter

def get_colors(image_path):
    try:
        img = Image.open(image_path)
        if img.mode != 'RGBA':
            img = img.convert('RGBA')
        
        pixels = img.getdata()
        
        # Filter out transparent pixels or mostly transparent pixels
        solid_pixels = [p[:3] for p in pixels if p[3] > 200 and p[:3] != (255, 255, 255)]
        
        counts = Counter(solid_pixels)
        most_common = counts.most_common(10)
        
        print(f"Colors for {image_path}:")
        for color, count in most_common:
            hex_color = '#{:02x}{:02x}{:02x}'.format(*color)
            print(f"{hex_color}: {count}")
    except Exception as e:
        print(f"Error: {e}")

get_colors('src/assets/mainLogoo.png')
get_colors('public/logo.png')
