import os
import base64
import uuid
from typing import Optional

def save_base64_image(base64_str: str, folder: str = "products") -> Optional[str]:
    """
    Saves a base64 encoded image to the specified uploads folder.
    Returns the public path (e.g. /uploads/products/filename.ext) or None on failure.
    """
    if not base64_str or not base64_str.startswith("data:image"):
        return None
        
    try:
        header, imgstr = base64_str.split(';base64,')
        ext = header.split('/')[-1]
        
        # Security check for extension
        if ext.lower() not in ['jpg', 'jpeg', 'png', 'webp', 'gif']:
            ext = 'jpg' # Default to jpg if unknown
            
        filename = f"{uuid.uuid4().hex}.{ext}"
        
        # Determine base directory (backend root)
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        upload_dir = os.path.join(base_dir, "uploads", folder)
        os.makedirs(upload_dir, exist_ok=True)
        
        filepath = os.path.join(upload_dir, filename)
        
        with open(filepath, "wb") as f:
            f.write(base64.b64decode(imgstr))
            
        print(f"[OK] Image saved to: {filepath}")
        return f"/uploads/{folder}/{filename}"
    except Exception as e:
        print(f"[ERROR] Failed to save base64 image: {e}")
        return None
