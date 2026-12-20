"""One still frame of the home.html black hole as a dim greyscale PNG, for the T3 Code theme.
Same maths as the canvas script; stdlib only. Usage: python3 blackhole_bg.py out.png [dim]"""
import math, random, struct, sys, zlib

W, H, P = 480, 270, 4                       # canvas pixels, scaled up P times (1920x1080)
DIM = float(sys.argv[2]) if len(sys.argv) > 2 else .45   # brightness of everything but the background
BG = 6
random.seed(7)
cx, cy, R = round(W * .7), round(H * .46), max(8, round(min(W, H) * .1))
tilt, squash = -0.62, 0.3
co, si = math.cos(tilt), math.sin(tilt)
bands = [(1.25, 1.75, 1), (1.9, 2.3, .8), (2.45, 2.75, .6), (2.9, 3.1, .45), (3.3, 3.45, .3)]
img = bytearray([BG]) * (W * H)

def at(r, a):
    s = min(1, squash + max(0, r / R - 4) * .07); dx, dy = r * math.cos(a), r * math.sin(a) * s
    return round(cx + dx * co - dy * si), round(cy + dx * si + dy * co), math.sin(a) < 0

def dot(x, y, g, dim=True):
    if 0 <= x < W and 0 <= y < H: img[y * W + x] = max(BG, int(g * DIM) if dim else int(g))

for _ in range(W * H // 140): dot(random.randrange(W), random.randrange(H), 25 + random.random() * 55)  # stars
for i in range(int(R * 3.4)):                                                                         # jets
    g = 200 - i * 160 / (R * 3.4)
    dot(cx - round(i * .62), cy - round(i * .78), g); dot(cx + round(i * .62), cy + round(i * .78), g)
for _ in range(W * H // 90):                                   # dust, spread over its whole inward path
    r = R * 1.1 + random.random() * (R * 2.9 + max(W, H) * .9)
    x, y, _b = at(r, random.random() * 6.283); dot(x, y, min(255, 45 + 900 / (r / R) ** 2))
front = []
for a0, b0, dens in bands:                                     # disk: back half, then shadow, then front half
    for _ in range(int(260 * dens * (b0 - a0) * R / 2)):
        x, y, back = at(R * (a0 + random.random() * (b0 - a0)), random.random() * 6.283)
        g = 150 + random.random() * 105 * dens
        dot(x, y, g) if back else front.append((x, y, g))
for y in range(H):                                             # black shadow
    for x in range(W):
        if (x - cx + .5) ** 2 + (y - cy + .5) ** 2 <= R * R: img[y * W + x] = 0
a = 0.0
while a < 6.283:                                               # thin white edge
    dot(round(cx + math.cos(a) * (R + .6)), round(cy + math.sin(a) * (R + .6)), 235); a += .5 / R
for x, y, g in front: dot(x, y, g)

rows = b''.join(b'\0' + bytes(b for b in img[y * W:(y + 1) * W] for _ in range(P)) for y in range(H) for _ in range(P))
chunk = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', W * P, H * P, 8, 0, 0, 0, 0)) \
    + chunk(b'IDAT', zlib.compress(rows, 9)) + chunk(b'IEND', b'')
open(sys.argv[1], 'wb').write(png)
