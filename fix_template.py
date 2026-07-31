import os

path = 'src/components/TreatmentPageTemplate.tsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the orphaned empty lines and observer.disconnect() inside the useEffect
content = content.replace(
    '  // Scroll to top on mount\n  window.scrollTo(0, 0);\n\n  \n\n  return () => observer.disconnect();\n  }, [treatment.slug]);',
    '  // Scroll to top on mount\n  window.scrollTo(0, 0);\n  }, [treatment.slug]);'
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Fixed TreatmentPageTemplate.tsx")
