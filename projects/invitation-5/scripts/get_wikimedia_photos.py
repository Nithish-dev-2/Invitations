import urllib.request
import json

queries = [
    "South Indian wedding couple",
    "Tamil wedding bride groom",
    "Telugu wedding couple",
    "Traditional South Indian wedding",
    "South Indian marriage bride groom"
]

results = []
for q in queries:
    url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(q)}&gsrlimit=30&prop=imageinfo&iiprop=url|mime|size|extmetadata&format=json"
    req = urllib.request.Request(url, headers={'User-Agent': 'WeddingApp/1.0'})
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for p in pages.values():
                title = p.get('title', '')
                info = p.get('imageinfo', [{}])[0]
                mime = info.get('mime', '')
                width = info.get('width', 0)
                height = info.get('height', 0)
                img_url = info.get('url', '')
                if mime == 'image/jpeg' and width >= 800 and height >= 800:
                    results.append({'title': title, 'url': img_url, 'w': width, 'h': height})
    except Exception as e:
        pass

unique = {r['title']: r for r in results}
print(f"High-res unique images: {len(unique)}")
for k, v in unique.items():
    print(f"{v['w']}x{v['h']} | {k} | {v['url']}")
