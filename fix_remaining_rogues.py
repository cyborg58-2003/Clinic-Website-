import os
import re

def fix_rogue_classes():
    replacements = [
        # about.tsx
        (r'className="relative w-full max-w-\[420px\] aspect-\[4/5\] overflow-hidden shadow-\[[^\]]+\] border-t-\[3px\] border-gold bg-\[\#EAE6DF\]"', 'className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-lg shadow-sm border border-border-subtle bg-background"'),
        (r'className="bg-background p-8 md:p-10 border-t-\[3px\] border-gold text-left shadow-\[[^\]]+\] hover:-translate-y-1 hover:shadow-\[[^\]]+\] transition-all duration-300 relative overflow-hidden"', 'className="card-standard text-left relative overflow-hidden"'),
        (r'className="relative aspect-\[4/5\] rounded-none overflow-hidden shadow-\[[^\]]+\] border-t-\[3px\] border-gold bg-background w-full max-w-\[420px\] mx-auto md:mx-0"', 'className="relative aspect-[4/5] rounded-lg overflow-hidden border border-border-subtle shadow-sm bg-background w-full max-w-[420px] mx-auto md:mx-0"'),
        (r'className="bg-navy text-white p-6 md:p-8 rounded-none border-t-\[3px\] border-gold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-\[[^\]]+\] group hover:-translate-y-1 transition-all duration-300"', 'className="card-standard bg-navy text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group"'),
        (r'className="bg-surface p-8 lg:p-10 border-t-\[3px\] border-gold border-b border-x border-border-subtle shadow-\[[^\]]+\] hover:-translate-y-1 hover:shadow-\[[^\]]+\] transition-all duration-300 flex flex-col items-start text-left"', 'className="card-standard flex flex-col items-start text-left"'),
        (r'className="bg-navy rounded-none border-t-\[3px\] border-gold p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-\[[^\]]+\] flex flex-col items-start text-left w-full max-w-\[850px\] mx-auto"', 'className="card-standard bg-navy text-white relative overflow-hidden flex flex-col items-start text-left w-full max-w-[850px] mx-auto"'),
        
        # testimonials.tsx
        (r'className="relative bg-surface p-6 md:p-10 lg:p-12 shadow-\[[^\]]+\] border border-border-subtle rounded-none overflow-hidden hover:shadow-\[[^\]]+\] transition-shadow duration-300"', 'className="card-standard relative overflow-hidden"'),
        (r'className="reveal bg-surface border border-border-subtle rounded-xl p-6 md:p-8 hover:-translate-y-1 hover:shadow-\[[^\]]+\] transition-all duration-300 flex flex-col justify-between h-full group text-left cursor-pointer relative overflow-hidden"', 'className="card-standard reveal flex flex-col justify-between h-full group text-left cursor-pointer relative overflow-hidden"'),
        (r'className="bg-surface border-t-\[3px\] border-gold border-b border-x border-border-subtle rounded-none p-8 md:p-12 text-left shadow-\[[^\]]+\] relative overflow-hidden flex flex-col items-start w-full"', 'className="card-standard text-left relative overflow-hidden flex flex-col items-start w-full"'),
        (r'className="text-\[9px\] font-bold uppercase tracking-widest text-\[\#25D366\] bg-\[\#25D366\]/10 px-1\.5 py-0\.5 rounded border border-\[\#25D366\]/20 flex items-center gap-1"', 'className="badge-standard !text-[#25D366] !bg-[#25D366]/10 !border-[#25D366]/20 flex items-center gap-1"'),
        (r'className="w-full sm:w-auto px-6 py-3\.5 border-\[1\.5px\] border-border-subtle rounded-md text-\[11px\] font-bold uppercase tracking-widest text-navy/60 hover:text-navy hover:bg-slate-50 transition-colors"', 'className="btn-secondary w-full sm:w-auto text-[11px] uppercase tracking-widest"'),
        (r'className="w-full sm:w-auto px-8 py-3\.5 rounded-md text-\[11px\] font-bold uppercase tracking-widest text-white bg-gold transition-all hover:scale-\[1\.02\] hover:shadow-\[[^\]]+\] text-center flex items-center justify-center"', 'className="btn-primary w-full sm:w-auto text-[11px] uppercase tracking-widest text-center"'),
        
        # index.tsx (Home page)
        (r'className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold px-6 py-3\.5 shadow-md hover:shadow-lg hover:shadow-\[\#C9A84C\]/15 text-white transition-all duration-300 hover:scale-\[1\.01\] active:scale-\[0\.99\] shimmer-btn-primary"', 'className="btn-primary shimmer-btn-primary"'),
        (r'className="w-full pl-12 pr-10 py-4 bg-surface border border-\[\#D0DAE6\] rounded-full text-\[15px\] placeholder-\[\#5A6B7C\]/70 text-navy shadow-\[[^\]]+\] focus:outline-none focus:border-gold focus:ring-\[3px\] focus:ring-\[\#C9A84C\]/15 transition-all duration-300 font-medium dfj-search-input"', 'className="input-standard pl-12 rounded-full dfj-search-input"'),
        (r'className="text-center py-20 bg-surface rounded-xl border border-dashed border-\[\#D0DAE6\] max-w-md mx-auto px-6 animate-in fade-in duration-300er"', 'className="card-standard text-center py-20 border-dashed max-w-md mx-auto animate-in fade-in"'),
        (r'className="dfj-reveal group relative overflow-hidden rounded-xl border border-border-subtle h-\[300px\] md:h-\[380px\] md:col-span-7 flex flex-col justify-end p-8 transition-all duration-300 hover:shadow-\[[^\]]+\] hover:-translate-y-1\.5"', 'className="card-standard dfj-reveal group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-7 flex flex-col justify-end p-8"'),
        (r'className="dfj-reveal group relative overflow-hidden rounded-xl border border-border-subtle h-\[300px\] md:h-\[380px\] md:col-span-5 flex flex-col justify-end p-8 transition-all duration-300 hover:shadow-\[[^\]]+\] hover:-translate-y-1\.5"', 'className="card-standard dfj-reveal group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-5 flex flex-col justify-end p-8"'),
        (r'className="bg-surface rounded-xl p-10 md:p-14 shadow-\[[^\]]+\] border border-border-subtle relative overflow-hidden"', 'className="card-standard relative overflow-hidden p-10 md:p-14"'),
        (r'className="dfj-reveal bg-background border border-border-subtle rounded-xl p-8 lg:p-10 transition-all duration-300 hover:shadow-\[[^\]]+\] hover:-translate-y-1 flex flex-col justify-between h-full"', 'className="card-standard dfj-reveal flex flex-col justify-between h-full"'),
        (r'className="dfj-reveal relative rounded-xl overflow-hidden bg-navy shadow-\[[^\]]+\] border border-white/10"', 'className="card-standard dfj-reveal relative overflow-hidden bg-navy !border-white/10"'),
        
        # book-appointment.tsx
        (r'className="lg:col-span-7 bg-surface rounded-none shadow-\[[^\]]+\] border-t-\[3px\] border-gold p-6 md:p-10 lg:p-12 reveal"', 'className="card-standard lg:col-span-7 reveal"'),
        (r'className="bg-navy text-\[\#FFFFFF\] p-6 md:p-8 shadow-\[[^\]]+\] transition-all duration-300 hover:-translate-y-1 hover:shadow-\[[^\]]+\] text-left reveal reveal-delay-200"', 'className="card-standard bg-navy text-white text-left reveal reveal-delay-200"'),
        (r'className="w-full inline-flex items-center justify-center gap-3 py-3\.5 px-4 text-\[12px\] font-bold uppercase tracking-widest bg-transparent border-\[1\.5px\] border-white/20 text-white transition-all duration-200 hover:bg-surface hover:text-navy hover:border-white"', 'className="btn-secondary-dark w-full text-[12px] uppercase tracking-widest"'),
        
        # blog/index.tsx & blog/$slug.tsx
        (r'className="bg-surface border border-\[\#D0DAE6\] rounded-3xl overflow-hidden hover:shadow-xl hover:border-gold transition-all duration-300 flex flex-col justify-between group"', 'className="card-standard flex flex-col justify-between group p-0 overflow-hidden"'),
        (r'className="bg-surface border border-\[\#D0DAE6\] rounded-3xl p-6 md:p-12 shadow-sm"', 'className="card-standard md:p-12"'),
        
        # treatments/index.tsx
        (r'className="reveal-section group relative overflow-hidden rounded-xl flex flex-col transition-all duration-300 hover:shadow-\[[^\]]+\] bg-surface border border-border-subtle hover:-translate-y-1"', 'className="card-standard p-0 reveal-section group relative overflow-hidden flex flex-col"'),
    ]
    
    for root, _, files in os.walk('src'):
        for file in files:
            if file.endswith('.tsx'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original = content
                for old_patt, new_repl in replacements:
                    content = re.sub(old_patt, new_repl, content)
                
                if content != original:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f'Replaced rogue elements in {path}')

fix_rogue_classes()
