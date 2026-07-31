path = 'src/routes/index.tsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

orig = content

# Fix all 4 hardcoded Link paths
content = content.replace(
    ' to="/treatments/aesthetic/botox"',
    ' to="/treatments/$department/$slug"\n params={{ department: "aesthetic", slug: "botox" }}'
)
content = content.replace(
    ' to="/treatments/aesthetic/hydrafacial"',
    ' to="/treatments/$department/$slug"\n params={{ department: "aesthetic", slug: "hydrafacial" }}'
)
content = content.replace(
    ' to="/treatments/aesthetic/laser-hair-removal"',
    ' to="/treatments/$department/$slug"\n params={{ department: "aesthetic", slug: "laser-hair-removal" }}'
)
content = content.replace(
    ' to="/treatments/aesthetic/fillers"',
    ' to="/treatments/$department/$slug"\n params={{ department: "aesthetic", slug: "fillers" }}'
)

if content != orig:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed index.tsx link types")
else:
    print("No changes made")
