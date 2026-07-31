import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
                
            orig = content
            content = re.sub(r'\breveal-base-delay-\d+\b', '', content)
            content = re.sub(r'\bhero-reveal-base-\d\b', '', content)
            
            # Clean up double spaces in class names
            content = re.sub(r' +', ' ', content)
            content = content.replace('className=" ', 'className="')
            
            if content != orig:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
