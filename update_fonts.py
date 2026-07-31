import os

def update_fonts():
    for root, _, files in os.walk('src'):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original = content
                
                # Replace Playfair Display with Outfit
                content = content.replace("'Playfair Display', serif", "'Outfit', sans-serif")
                
                # Replace Inter with Plus Jakarta Sans
                content = content.replace("'Inter', sans-serif", "'Plus Jakarta Sans', sans-serif")
                
                if content != original:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f'Updated fonts in {path}')

if __name__ == '__main__':
    update_fonts()
