import re

def update_css():
    path = 'src/styles.css'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Update button hover utilities by removing tailwind hover utilities from components
    def strip_hover_classes(text):
        res = re.sub(r'hover:[^\s]+\s*', '', text)
        res = re.sub(r'transition-[^\s]+\s*', '', res)
        res = re.sub(r'duration-[^\s]+\s*', '', res)
        res = re.sub(r'ease-out\s*', '', res)
        return res
    
    components_pattern = r'@layer components\s*\{([\s\S]*?)\}'
    
    def process_components(match):
        comps = match.group(1)
        comps = strip_hover_classes(comps)
        return '@layer components {' + comps + '}'
        
    content = re.sub(components_pattern, process_components, content)
    
    # Append the custom CSS for reveals and hover fx
    new_css = """

/* === SCROLL REVEAL (INDUSTRY STANDARD) === */
.reveal-base {
  opacity: 0;
  transform: translateY(28px);
  filter: blur(4px);
  transition: opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), 
              transform 700ms cubic-bezier(0.16, 1, 0.3, 1), 
              filter 700ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (max-width: 768px) {
  .reveal-base {
    transform: translateY(16px);
    filter: blur(2px);
  }
}

.reveal-base.is-revealed {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0px);
}

.reveal-image {
  opacity: 0;
  transform: scale(0.96);
  filter: none;
  transition: opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), 
              transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-image.is-revealed {
  opacity: 1;
  transform: scale(1);
}

@media (prefers-reduced-motion) {
  .reveal-base {
    transform: none !important;
    filter: none !important;
    transition: opacity 700ms ease !important;
  }
  .reveal-base.is-revealed {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
  }
  .reveal-image {
    transform: none !important;
    transition: opacity 800ms ease !important;
  }
}

/* === HOVER MICRO-INTERACTIONS === */
.btn-primary, .btn-secondary, .btn-secondary-dark, .btn-whatsapp, .btn-whatsapp-dark {
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), 
              background-color 200ms cubic-bezier(0.16, 1, 0.3, 1), 
              box-shadow 200ms cubic-bezier(0.16, 1, 0.3, 1), 
              border-color 200ms cubic-bezier(0.16, 1, 0.3, 1), 
              color 200ms cubic-bezier(0.16, 1, 0.3, 1) !important;
  will-change: transform;
}

.btn-primary:hover {
  background-color: var(--color-gold-hover);
  transform: translateY(-1px) scale(1.02);
  box-shadow: var(--shadow-sm);
}

.btn-secondary:hover, .btn-whatsapp:hover {
  background-color: rgba(45, 74, 107, 0.05);
  transform: translateY(-1px) scale(1.02);
}

.btn-secondary-dark:hover, .btn-whatsapp-dark:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: #FFFFFF;
  transform: translateY(-1px) scale(1.02);
}

.card-standard {
  transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1), 
              box-shadow 350ms cubic-bezier(0.16, 1, 0.3, 1) !important;
  will-change: transform;
}

.card-standard:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

/* Images inside cards */
.card-image-wrap {
  overflow: hidden;
}

.card-image-wrap img, .card-image {
  transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1) !important;
  will-change: transform;
}

.card-standard:hover .card-image-wrap img, .card-standard:hover .card-image {
  transform: scale(1.04);
}
"""
    
    if "/* === SCROLL REVEAL (INDUSTRY STANDARD) === */" not in content:
        content += new_css

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
        
    print("styles.css updated")

if __name__ == '__main__':
    update_css()
