import os
import re

# Map: file -> list of (search_str, replacement_str)
patches = {
    "src/routes/about.tsx": [
        # Add stagger data-delay to hero elements
        (
            'className="reveal-base text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3">\n <span className="w-8 h-[1px] bg-gold"></span> ABOUT DFJ CLINICS',
            'className="reveal-base text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3" data-delay="0ms">\n <span className="w-8 h-[1px] bg-gold"></span> ABOUT DFJ CLINICS',
        ),
        (
            'className="reveal-base text-[2.5rem] sm:text-[3.25rem] md:text-[3.5rem] lg:text-[4rem] font-bold text-navy leading-[1.1] mb-5 max-w-[600px]" style={display}>',
            'className="reveal-base text-[2.5rem] sm:text-[3.25rem] md:text-[3.5rem] lg:text-[4rem] font-bold text-navy leading-[1.1] mb-5 max-w-[600px]" data-delay="90ms" style={display}>',
        ),
        (
            'className="reveal-base text-[14px] md:text-[16px] text-navy/70 leading-relaxed mb-8 max-w-md md:max-w-[460px] lg:max-w-[500px] text-left">',
            'className="reveal-base text-[14px] md:text-[16px] text-navy/70 leading-relaxed mb-8 max-w-md md:max-w-[460px] lg:max-w-[500px] text-left" data-delay="180ms">',
        ),
        (
            'className="reveal-base flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">',
            'className="reveal-base flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2" data-delay="270ms">',
        ),
        # Hero image — use reveal-image for scale entrance instead of fade-up
        (
            'className="w-full md:w-[45%] flex justify-center lg:justify-end reveal-base" style={{ transitionDelay: \'200ms\' }}>',
            'className="w-full md:w-[45%] flex justify-center lg:justify-end reveal-image" data-delay="180ms">',
        ),
    ],
}


def apply_patches():
    for filepath, file_patches in patches.items():
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        orig = content
        for search, replace in file_patches:
            content = content.replace(search, replace)
        if content != orig:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Patched {filepath}")
        else:
            print(f"No changes in {filepath}")

apply_patches()
