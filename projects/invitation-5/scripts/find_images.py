import urllib.request
import urllib.parse
import json

queries = [
    "South Indian wedding",
    "Tamil wedding",
    "Telugu wedding",
    "Indian bride groom",
    "Kanchipuram wedding",
    "Kerala Hindu wedding"
]

all_images = []

for q in queries:
    url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(q)}&gsrlimit=20&prop=imageinfo&iiprop=url|mime|size&format=json"
    req = urllib.request.Request(url, headers={'User-Agent': 'WeddingApp/1.0 (test@example.com)'})
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for p in pages.values():
                title = p.get('title', '')
                info = p.get('imageinfo', [{}])[0]
                mime = info.get('mime', '')
                img_url = info.get('url', '')
                if mime in ['image/jpeg', 'image/png', 'image/webp'] and not title.lower().endswith('.pdf'):
                    all_images.append({'title': title, 'url': img_url})
    except Exception as e:
        print(f"Error for {q}: {e}")

print(f"Total images found: {len(all_images)}")
unique = {x['title']: x['url'] for x in all_images}
for title, u in list(unique.items())[:30]:
    print(f"{title} -> {u}")
