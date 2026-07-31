import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original = content
            
            # 1. Fix inputs
            content = re.sub(r'className="[^"]*form-input[^"]*"', 'className="input-standard"', content)
            
            # 2. Fix whatsapp buttons on light backgrounds (Contact/Book Appointment)
            content = content.replace('className="btn-whatsapp-dark"', 'className="btn-whatsapp"')
            
            # 3. Fix rogue cards (Contact Form wrapper, Book Appointment Trust Card)
            content = re.sub(r'className="bg-surface p-6 md:p-10 lg:p-12 shadow-sm rounded-none border-t-\[3px\] border-gold[^"]*"', 'className="card-standard"', content)
            content = re.sub(r'className="bg-surface p-8 md:p-10 lg:p-12 rounded-none shadow-\[0_10px_40px_-10px_rgba\(45,74,107,0\.06\)\] border-t-\[3px\] border-gold[^"]*"', 'className="card-standard"', content)
            
            # 4. Fix submit another message button in Contact
            content = re.sub(r'<button[^>]*className="text-\[10px\][^"]*"[^>]*>\s*Send Another Message\s*</button>', r'<button onClick={() => setSubmitSuccess(false)} className="btn-secondary mt-4">Send Another Message</button>', content)
            
            if content != original:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f'Fixed rogues in {path}')
