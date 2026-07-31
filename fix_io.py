import os
import re

files_to_fix = [
    'src/routes/treatments/index.tsx',
    'src/routes/testimonials.tsx',
    'src/routes/contact.tsx',
    'src/routes/book-appointment.tsx',
    'src/routes/about.tsx'
]

for path in files_to_fix:
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    orig = content
    
    # We want to remove the specific IntersectionObserver setup for `.reveal` classes
    # usually inside useEffect
    
    # This matches the common pattern I used in the codebase
    content = re.sub(r'const io = new IntersectionObserver\([\s\S]*?io\.observe\(el\);\s*\}\);', '', content)
    content = re.sub(r'const observer = new IntersectionObserver\([\s\S]*?observer\.observe\(el\);\s*\}\);', '', content)
    
    content = re.sub(r'return \(\) => io\.disconnect\(\);', '', content)
    content = re.sub(r'return \(\) => observer\.disconnect\(\);', '', content)
    
    content = re.sub(r'const targets = document\.querySelectorAll<HTMLElement>\("\.reveal-section"\);\s*targets\.forEach\(\(el\) => \{[^}]*\}\);', '', content)
    content = re.sub(r'const elements = document\.querySelectorAll\("\.reveal"\);\s*elements\.forEach\(\(el\) => \{[^}]*\}\);', '', content)
    
    # Clean up empty useEffects that might be left over
    content = re.sub(r'useEffect\(\(\) => \{\s*\}, \[\]\);', '', content)

    if content != orig:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Fixed {path}')
