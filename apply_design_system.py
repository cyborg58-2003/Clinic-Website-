import os
import re

CSS_TOKENS = """
@theme inline {
  --color-navy: #2D4A6B;
  --color-navy-dark: #1F3450;
  --color-gold: #C9A84C;
  --color-gold-hover: #B8973E;
  --color-background: #F5F7FA;
  --color-surface: #FFFFFF;
  --color-text-primary: #2D4A6B;
  --color-text-body: #5B6B7D;
  --color-border-subtle: rgba(45, 74, 107, 0.12);
  --color-success: #16A34A;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 999px;
  --radius-none: 0px;

  --shadow-sm: 0 1px 2px rgba(45, 74, 107, 0.06);
  --shadow-md: 0 4px 12px rgba(45, 74, 107, 0.10);
  --shadow-lg: 0 12px 32px rgba(45, 74, 107, 0.14);

  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
  --duration-slower: 500ms;
}
"""

def update_css():
    with open('src/styles.css', 'r', encoding='utf-8') as f:
        content = f.read()
    
    if '--color-navy:' not in content:
        # Insert right after @theme inline {
        content = content.replace('@theme inline {', CSS_TOKENS.strip())
        with open('src/styles.css', 'w', encoding='utf-8') as f:
            f.write(content)
        print("Updated src/styles.css with design tokens.")

def replace_in_files():
    replacements = [
        # Colors (Tailwind classes)
        (r'bg-\[\#2D4A6B\]', 'bg-navy'),
        (r'text-\[\#2D4A6B\]', 'text-navy'),
        (r'border-\[\#2D4A6B\]', 'border-navy'),
        (r'bg-\[\#C9A84C\]', 'bg-gold'),
        (r'text-\[\#C9A84C\]', 'text-gold'),
        (r'border-\[\#C9A84C\]', 'border-gold'),
        (r'bg-\[\#F5F7FA\]', 'bg-background'),
        (r'text-\[\#F5F7FA\]', 'text-background'),
        (r'bg-\[\#FFFFFF\]', 'bg-surface'),
        (r'bg-white', 'bg-surface'),
        (r'text-\[\#5A6B7C\]', 'text-text-body'),
        (r'text-\[\#5B6B7D\]', 'text-text-body'),
        (r'text-slate-500', 'text-text-body'),
        (r'border-\[\#EAE6DF\]', 'border-border-subtle'),
        (r'border-\[\#E2EAF4\]', 'border-border-subtle'),
        
        # Colors (Inline styles)
        (r'"#2D4A6B"', '"var(--color-navy)"'),
        (r'"#C9A84C"', '"var(--color-gold)"'),
        (r'"#F5F7FA"', '"var(--color-background)"'),
        (r'"#5A6B7C"', '"var(--color-text-body)"'),
        (r'"#5B6B7D"', '"var(--color-text-body)"'),
        
        # Radii
        (r'rounded-\[8px\]', 'rounded-sm'),
        (r'rounded-\[12px\]', 'rounded-md'),
        (r'rounded-\[16px\]', 'rounded-lg'),
        (r'rounded-2xl', 'rounded-lg'),
        (r'rounded-\[20px\]', 'rounded-lg'),
        (r'rounded-\[24px\]', 'rounded-xl'),
        (r'rounded-\[28px\]', 'rounded-xl'),
        (r'rounded-\[32px\]', 'rounded-xl'),
        
        # Shadows
        (r'shadow-\[0_2px_16px_rgba\(10,24,40,0\.06\)\]', 'shadow-sm'),
        (r'shadow-\[0_4px_20px_rgba\(0,0,0,0\.02\)\]', 'shadow-sm'),
        (r'shadow-\[0_8px_20px_rgba\(201,168,76,0\.3\)\]', 'shadow-md'),
        (r'shadow-\[0_20px_40px_-10px_rgba\(45,74,107,0\.15\)\]', 'shadow-md'),
        (r'shadow-\[0_20px_60px_-15px_rgba\(45,74,107,0\.2\)\]', 'shadow-lg'),
        
        # Durations
        (r'duration-200', 'duration-normal'),
        (r'duration-300', 'duration-slow'),
        (r'duration-400', 'duration-slower'),
        (r'duration-500', 'duration-slower'),
        (r'duration-700', 'duration-slower'),
    ]
    
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith(('.tsx', '.ts')):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                for old, new in replacements:
                    content = re.sub(old, new, content)
                
                if content != original_content:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f"Updated {path}")

update_css()
replace_in_files()
