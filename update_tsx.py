import re
import os

def process_tsx():
    for root, _, files in os.walk('src'):
        for file in files:
            if not file.endswith('.tsx') and not file.endswith('.ts'): continue
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
                
            orig = content
            
            # Remove inline style tags for reveals in testimonials.tsx
            content = re.sub(r'<style>\s*\.reveal[\s\S]*?</style>', '', content)
            
            def replace_classname(match):
                class_str = match.group(1)
                
                # Check for delays
                delay_match = re.search(r'reveal-delay-(\d+)', class_str)
                hero_match = re.search(r'hero-reveal-(\d)', class_str)
                animate_delay_match = re.search(r'delay-\[(\d+)ms\]', class_str)
                
                delay_val = None
                if delay_match:
                    delay_val = f"{delay_match.group(1)}ms"
                elif animate_delay_match:
                    delay_val = f"{animate_delay_match.group(1)}ms"
                elif hero_match:
                    # hero-reveal-0 = 80ms, 1 = 180ms, 2 = 280ms, 3 = 380ms...
                    delay_val = f"{int(hero_match.group(1)) * 90}ms" # User spec: 90ms stagger
                    
                # Replace classes
                class_str = re.sub(r'\b(reveal-section|reveal|dfj-reveal|hero-reveal)\b', 'reveal-base', class_str)
                class_str = re.sub(r'\breveal-delay-\d+\b', '', class_str)
                class_str = re.sub(r'\bhero-reveal-\d\b', '', class_str)
                
                # replace animate-in fade-in etc
                class_str = re.sub(r'\banimate-in\b', 'reveal-base', class_str)
                class_str = re.sub(r'\bfade-in(-[^\s]+)?\b', '', class_str)
                class_str = re.sub(r'\bslide-in-[^\s]+\b', '', class_str)
                class_str = re.sub(r'\bzoom-in(-[^\s]+)?\b', '', class_str)
                class_str = re.sub(r'\bfill-mode-[^\s]+\b', '', class_str)
                class_str = re.sub(r'\bduration-\d+er\b', '', class_str)
                class_str = re.sub(r'\bdelay-\[\d+ms\]\b', '', class_str)
                
                # clean up multiple spaces
                class_str = re.sub(r'\s+', ' ', class_str).strip()
                
                # If there is a delay, we add data-delay
                if delay_val:
                    return f'className="{class_str}" data-delay="{delay_val}"'
                else:
                    return f'className="{class_str}"'
            
            # Match className="..."
            content = re.sub(r'className="([^"]+)"', replace_classname, content)
            
            # Now specifically for images, if they have reveal-base, change to reveal-image
            # <img ... className="... reveal-base ..." ... />
            def change_to_reveal_image(match):
                tag = match.group(0)
                if 'reveal-base' in tag:
                    tag = tag.replace('reveal-base', 'reveal-image')
                return tag
            
            content = re.sub(r'<img[^>]+>', change_to_reveal_image, content)
            
            # Clean up JS observer in index.tsx
            if 'dfj-reveal' in content or 'reveal' in content:
                content = re.sub(r'const observer = new IntersectionObserver[\s\S]*?observer\.observe\(el\);\s*\}\);', '', content)
                content = re.sub(r'const elements = document\.querySelectorAll\("\.dfj-reveal"\);[\s\S]*?elements\.forEach[\s\S]*?\);', '', content)
            
            # Clean up JS observer in testimonials.tsx
            if file == 'testimonials.tsx':
                 content = re.sub(r'const elements = document\.querySelectorAll\("\.reveal"\);[\s\S]*?elements\.forEach[\s\S]*?\);', '', content)
                 content = re.sub(r'const observer = new IntersectionObserver[\s\S]*?observer\.observe\(el\);\s*\}\);', '', content)

            if content != orig:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f"Updated {path}")

process_tsx()
