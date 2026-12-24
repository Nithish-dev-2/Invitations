"""Replace the moving old symbol group in the existing envelope video."""
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
W, H = 704, 1216
emblem = Image.open(ROOT / 'Un used/public/invitation/shanku-namam-chakra.png').convert('RGBA')
emblem = emblem.crop(emblem.getbbox())
decoder = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(ROOT / 'Un used/public/invitation/intro-envelope.mp4'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
encoder = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-an', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(ROOT / 'public/invitation/intro-envelope-sacred.mp4')], stdin=subprocess.PIPE)
positions = []
while True:
    raw = decoder.stdout.read(W * H * 3)
    if not raw:
        break
    if len(raw) != W * H * 3:
        raise RuntimeError('Incomplete video frame')
    frame = np.frombuffer(raw, np.uint8).reshape(H, W, 3).copy()
    region = frame[45:220, 330:375].astype(np.int16)
    gold = (region[:, :, 0] > 180) & (region[:, :, 1] > 140) & (region[:, :, 2] > 65) & ((region[:, :, 0] - region[:, :, 1]) < 95)
    rows = np.where(gold.sum(axis=1) > 2)[0] + 45
    groups = np.split(rows, np.where(np.diff(rows) > 3)[0] + 1)
    groups = [g for g in groups if len(g) >= 12]
    if not groups:
        raise RuntimeError('Could not track the original Namam')
    top, bottom = int(groups[0][0]), int(groups[0][-1])
    scale = (bottom - top + 1) / 40
    x0, x1 = int(352 - 103 * scale), int(352 + 103 * scale)
    y0, y1 = max(0, top - 8), int(bottom + 31 * scale)
    # Reconstruct only the plain maroon area behind the old symbols from its side edges.
    left = frame[y0:y1, x0-4:x0].mean(axis=1)[:, None, :]
    right = frame[y0:y1, x1:x1+4].mean(axis=1)[:, None, :]
    t = np.linspace(0, 1, x1-x0)[None, :, None]
    fill = left * (1-t) + right*t
    yy, xx = np.mgrid[0:y1-y0, 0:x1-x0]
    feather = np.minimum.reduce([xx, x1-x0-1-xx, yy, y1-y0-1-yy])
    alpha = np.clip(feather / 5, 0, 1)[:, :, None]
    frame[y0:y1, x0:x1] = np.clip(fill*alpha + frame[y0:y1, x0:x1]*(1-alpha), 0, 255).astype(np.uint8)
    ew = round(174 * scale)
    eh = round(ew * emblem.height / emblem.width)
    mark = emblem.resize((ew, eh), Image.Resampling.LANCZOS)
    px, py = (W-ew)//2, round((top+bottom)/2 - eh/2 + 5*scale)
    rgba = np.array(mark)
    a = rgba[:, :, 3:4].astype(float)/255
    frame[py:py+eh, px:px+ew] = (rgba[:, :, :3]*a + frame[py:py+eh, px:px+ew]*(1-a)).astype(np.uint8)
    if len(positions) in (0, 60, 120, 180, 240, 297):
        Image.fromarray(frame).save(ROOT / f'tmp/sacred-video-frame-{len(positions):03}.jpg')
    encoder.stdin.write(frame.tobytes())
    positions.append((top, bottom))
encoder.stdin.close()
if decoder.wait() or encoder.wait():
    raise RuntimeError('Video encoding failed')
print(f'Encoded {len(positions)} frames; tracked Namam top range {min(p[0] for p in positions)}–{max(p[0] for p in positions)}')
