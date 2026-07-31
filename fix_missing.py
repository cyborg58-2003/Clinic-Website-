import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original = content
            
            # Fix rogue button in TreatmentPageTemplate
            content = re.sub(r'className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-4 bg-gold text-\[15px\] font-bold text-white hover:scale-\[1\.02\] hover:shadow-md transition-all duration-200"', 'className="btn-primary w-full"', content)
            
            # Fix rogue badges in TreatmentPageTemplate
            content = re.sub(r'className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-\[\#D0DAE6\] text-\[13px\] font-semibold text-navy shadow-sm"', 'className="badge-standard !normal-case !text-[13px] !bg-surface !border-border-subtle !text-navy flex items-center gap-2"', content)
            content = re.sub(r'className="flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 border border-navy/10 text-\[12px\] font-extrabold tracking-wider uppercase text-navy shadow-sm"', 'className="badge-standard flex items-center gap-2"', content)
            
            # Any remaining card wrappers
            content = re.sub(r'className="bg-surface border border-border-subtle rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300"', 'className="card-standard"', content)
            
            if content != original:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f'Fixed missing rogues in {path}')
