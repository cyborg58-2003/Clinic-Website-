import os
from PIL import Image

def convert_images():
    public_dir = 'public'
    converted_files = {}

    for root, _, files in os.walk(public_dir):
        for file in files:
            lower_file = file.lower()
            if lower_file.endswith('.png') or lower_file.endswith('.jpg') or lower_file.endswith('.jpeg'):
                file_path = os.path.join(root, file)
                
                # Get name without extension
                base_name = os.path.splitext(file)[0]
                webp_path = os.path.join(root, base_name + '.webp')
                
                try:
                    with Image.open(file_path) as img:
                        # Convert to RGB if necessary (for saving as WebP)
                        if img.mode in ("RGBA", "P"):
                            # If it's a PNG with transparency, WebP supports it natively
                            img.save(webp_path, 'webp')
                        else:
                            img = img.convert("RGB")
                            img.save(webp_path, 'webp')
                    
                    print(f"Converted {file} to {base_name}.webp")
                    
                    # Store mapping for replacement
                    converted_files[file] = base_name + '.webp'
                    
                    # Remove original
                    os.remove(file_path)
                except Exception as e:
                    print(f"Failed to convert {file}: {e}")

    # Now replace references in src/
    for root, _, files in os.walk('src'):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.css'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original = content
                for old_file, new_file in converted_files.items():
                    # Just naive replace - safe enough for file names in this context
                    # E.g. "clinic_interior_1.png" -> "clinic_interior_1.webp"
                    content = content.replace(old_file, new_file)
                
                if content != original:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f'Updated references in {path}')

if __name__ == '__main__':
    convert_images()
