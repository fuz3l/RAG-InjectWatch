import os
from PIL import Image, ImageDraw

def create_scan_icon(size):
    # Create transparent image
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    
    # Scale coordinates based on size
    scale = size / 24.0
    
    # Draw scan icon: a magnifying glass with scanning lines
    # Circle for magnifier
    cx, cy, r = 10 * scale, 10 * scale, 6 * scale
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline="white", width=int(max(1.5, 1.5 * scale)))
    
    # Handle/line
    hx1, hy1 = 14 * scale, 14 * scale
    hx2, hy2 = 20 * scale, 20 * scale
    draw.line([hx1, hy1, hx2, hy2], fill="white", width=int(max(2.0, 2.0 * scale)))
    
    return image

def create_result_icon(size):
    # Create transparent image
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    
    # Scale coordinates based on size
    scale = size / 24.0
    
    # Draw result/shield icon
    # Shield shape points
    # Top-left, top-right, bottom-right curves to bottom-center, bottom-left curves to bottom-center
    points = [
        (4 * scale, 4 * scale),
        (12 * scale, 2 * scale),
        (20 * scale, 4 * scale),
        (20 * scale, 12 * scale),
        (12 * scale, 20 * scale),
        (4 * scale, 12 * scale)
    ]
    
    # Draw outline of shield
    draw.polygon(points, outline="white", width=int(max(1.5, 1.5 * scale)))
    
    # Draw a little inner checkmark or vertical line to make it premium
    cx1, cy1 = 9 * scale, 11 * scale
    cx2, cy2 = 11.5 * scale, 14 * scale
    cx3, cy3 = 16 * scale, 9 * scale
    draw.line([cx1, cy1, cx2, cy2], fill="white", width=int(max(1.5, 1.5 * scale)))
    draw.line([cx2, cy2, cx3, cy3], fill="white", width=int(max(1.5, 1.5 * scale)))
    
    return image

def main():
    target_dir = "assets/images/tabIcons"
    os.makedirs(target_dir, exist_ok=True)
    
    sizes = {
        "": 24,
        "@2x": 48,
        "@3x": 72
    }
    
    for suffix, size in sizes.items():
        scan_img = create_scan_icon(size)
        scan_img.save(os.path.join(target_dir, f"scan{suffix}.png"))
        
        result_img = create_result_icon(size)
        result_img.save(os.path.join(target_dir, f"result{suffix}.png"))
        
        print(f"Generated scan{suffix}.png and result{suffix}.png ({size}x{size})")

if __name__ == "__main__":
    main()
