import os
import re

CSS_COMPONENTS = """
@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 rounded-md bg-gold text-[15px] font-semibold text-navy hover:bg-[#B8973E] hover:-translate-y-[1px] hover:scale-[1.02] hover:shadow-md transition-all duration-normal ease-out min-h-[44px];
  }
  .btn-secondary {
    @apply inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 rounded-md border-[1.5px] border-navy bg-transparent text-[15px] font-semibold text-navy hover:bg-navy/5 hover:-translate-y-[1px] transition-all duration-normal ease-out min-h-[44px];
  }
  .btn-secondary-dark {
    @apply inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 rounded-md border-[1.5px] border-white/40 bg-transparent text-[15px] font-semibold text-white hover:bg-white/10 hover:border-white transition-all duration-normal ease-out min-h-[44px];
  }
  .btn-whatsapp {
    @apply inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 rounded-md border-[1.5px] border-navy bg-transparent text-[15px] font-semibold text-navy hover:bg-navy/5 hover:-translate-y-[1px] transition-all duration-normal ease-out min-h-[44px];
  }
  .btn-whatsapp-dark {
    @apply inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 rounded-md border-[1.5px] border-white/40 bg-transparent text-[15px] font-semibold text-white hover:bg-white/10 hover:border-white transition-all duration-normal ease-out min-h-[44px];
  }

  .card-standard {
    @apply bg-surface rounded-lg p-5 md:p-6 border border-border-subtle shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-slow ease-out;
  }
  
  .input-standard {
    @apply w-full px-4 py-3 rounded-sm border border-border-subtle bg-surface text-[15px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-fast;
  }
  
  .badge-standard {
    @apply rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider bg-gold/10 text-gold border border-gold/20;
  }
  
  .badge-glass {
    @apply rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider bg-white/15 text-white border border-white/25 backdrop-blur-md;
  }
}
"""

def update_css():
    with open('src/styles.css', 'r', encoding='utf-8') as f:
        content = f.read()
    
    if '@layer components' not in content:
        content += "\n" + CSS_COMPONENTS
        with open('src/styles.css', 'w', encoding='utf-8') as f:
            f.write(content)
        print("Added components to src/styles.css")

def process_files():
    for root, _, files in os.walk('src'):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                
                # Replace CTA Banner rounded corners and padding
                content = re.sub(
                    r'(className="[^"]*bg-navy[^"]*)(rounded-[^"\s]+)([^"]*")',
                    r'\1rounded-none\3',
                    content
                )
                
                # Manual pass for common buttons based on background and border
                # If it's a link or a button with padding px- and py-
                def replace_button_classes(match):
                    classes = match.group(1)
                    if 'WhatsApp' in content[match.end():match.end()+200] or 'wa.me' in content[match.start()-200:match.start()]:
                        # It's a whatsapp button
                        if 'text-white' in classes or 'bg-navy' in content[match.start()-300:match.start()]:
                            return 'className="btn-whatsapp-dark"'
                        return 'className="btn-whatsapp"'
                    if 'bg-gold' in classes or 'bg-[#C9A84C]' in classes:
                        return 'className="btn-primary"'
                    if 'border' in classes and ('text-white' in classes or 'border-white' in classes):
                        return 'className="btn-secondary-dark"'
                    if 'border' in classes and ('text-navy' in classes or 'border-navy' in classes):
                        return 'className="btn-secondary"'
                    return match.group(0) # don't change if unsure

                # We search for button-like elements. Usually they have `inline-flex`, `px-`, `py-`
                content = re.sub(r'className="([^"]*inline-flex[^"]*px-[^"]*py-[^"]*)"', replace_button_classes, content)
                
                # Let's replace inputs
                # <input className="..."
                content = re.sub(r'<input\s+([^>]*?)className="([^"]*px-[^"]*py-[^"]*border[^"]*)"', r'<input \1className="input-standard"', content)
                content = re.sub(r'<textarea\s+([^>]*?)className="([^"]*px-[^"]*py-[^"]*border[^"]*)"', r'<textarea \1className="input-standard"', content)
                content = re.sub(r'<select\s+([^>]*?)className="([^"]*px-[^"]*py-[^"]*border[^"]*)"', r'<select \1className="input-standard"', content)

                # Badges
                content = re.sub(r'className="([^"]*text-\[1[01]px\][^"]*uppercase[^"]*rounded-full[^"]*)"', 'className="badge-standard"', content)
                content = re.sub(r'className="([^"]*text-\[1[01]px\][^"]*rounded-full[^"]*uppercase[^"]*)"', 'className="badge-standard"', content)
                content = re.sub(r'className="([^"]*rounded-full[^"]*text-\[1[01]px\][^"]*uppercase[^"]*)"', 'className="badge-standard"', content)
                
                # Check if backdrop-blur is in badge-standard, change to badge-glass
                content = re.sub(r'className="badge-standard"[^>]*>([^<]*backdrop-blur[^<]*)', r'className="badge-glass">\1', content)
                # Actually, the badge-glass is usually applied in image overlays. Let's just do a manual replace for glass badges if needed.

                if content != original_content:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f"Updated classes in {path}")

update_css()
process_files()
