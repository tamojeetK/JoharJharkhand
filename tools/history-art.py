#!/usr/bin/env python3
"""Draws the pictures for history.html into img/hist/: the layers of soil, the sal root that runs through them and what is found in each.
Run it from the project folder: python3 tools/history-art.py
It borrows its brushes and colours from festival-art.py. Every shape is worked out here; nothing is traced.
The finds are all drawn on the same 600 by 600 sheet with the ground at y 540, so the parts of one find simply lie on top of each other."""
import importlib.util
import math
import os
import random

spec = importlib.util.spec_from_file_location('festival_art', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'festival-art.py'))
A = importlib.util.module_from_spec(spec)
spec.loader.exec_module(A)
A.OUT = 'img/hist/'
os.makedirs(A.OUT, exist_ok=True)
INK, CREAM, OCHRE, RUST, LEAF, DEEP = A.INK, A.CREAM, A.OCHRE, A.RUST, A.LEAF, A.DEEP
shape, line, poly, brush, dot, ring, at, bez, oval, save, n = A.shape, A.line, A.poly, A.brush, A.dot, A.ring, A.at, A.bez, A.oval, A.save, A.n
T = math.tau

# the soil, from the top down: ground, the same a little deeper, what lies in it. The first colours are repeated in css/history.css
SOIL = [('#FFD152', '#F3BC2C', 'crumb'), ('#FFBE5C', '#F2A638', 'pebble'), ('#FFA765', '#F08C42', 'slag'), ('#F9936F', '#E97850', 'crumb'),
        ('#FFAE97', '#F0917A', 'pebble'), ('#F0A277', '#DE8759', 'brick'), ('#FFC9A8', '#F2AC84', 'crumb'), ('#F2A9B4', '#E08C99', 'slag'),
        ('#D3C1EC', '#BBA5DD', 'pebble'), ('#F6CE8E', '#E6B568', 'hatch'), ('#B5DCA0', '#97C87F', 'shell'), ('#BDE9F2', '#FFE49A', None)]


def soil():
    for k, (c, d, what) in enumerate(SOIL, 1):
        rnd = random.Random(k * 7)
        # the cut edge: one long wobble, inked like the lines on the painted walls
        p = [(-20, 40)] + [(x, 34 + 15 * math.sin(x / 1440 * T * (1 + k % 3) + k) + rnd.uniform(-9, 9)) for x in range(60, 1440, 92)] + [(1460, 38)]
        s = f'<path d="{A.curve(p)}V90H-20z" fill="{c}"/>' + line(p, 6)
        for i in range(26):                                 # hatching under the line, broken here and there
            x = 20 + i * 55 + rnd.uniform(-12, 12)
            y = next(b[1] + (a[1] - b[1]) * (b[0] - x) / (b[0] - a[0]) for a, b in zip(p, p[1:]) if a[0] <= x <= b[0])
            if rnd.random() < .8 and k < 12:
                s += line([(x, y + 13), (x - 5, y + 13 + rnd.uniform(8, 17))], 4, d)
        w, h = 1440, 80
        v = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" preserveAspectRatio="none" stroke-linecap="round" stroke-linejoin="round">{s}</svg>'
        open(f'{A.OUT}edge-{k}.svg', 'w', encoding='utf8').write(v)
        if what:
            save(f'soil-{k}', 480, 480, speckle(what, mix(c, d, .42), rnd))
            heap(k, c, d, rnd)


def mix(a, b, t):
    return '#' + ''.join(f'{round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t):02X}' for i in (1, 3, 5))


def speckle(what, d, rnd):
    """a repeating patch of what lies in the soil, kept faint because words are read on top of it"""
    spots = []
    while len(spots) < 13:
        x, y = rnd.uniform(34, 446), rnd.uniform(34, 446)
        if all(math.hypot(x - a, y - b) > 88 for a, b in spots):
            spots.append((x, y))
    s = ''
    for i, (x, y) in enumerate(spots):
        t = rnd.uniform(0, 180)
        if what == 'crumb':
            b = ''.join(dot(rnd.uniform(-22, 22), rnd.uniform(-16, 16), rnd.uniform(2.5, 6), d) for _ in range(4))
        elif what == 'pebble':
            b = f'<path d="{A.curve(oval(0, 0, rnd.uniform(12, 22), rnd.uniform(8, 13), 8), True)}" fill="{d}"/>' if i % 2 else dot(0, 0, 5, d) + dot(16, 7, 3.5, d)
        elif what == 'slag':
            b = f'<path d="{A.curve(oval(0, 0, 17, 13, 9), True)}" fill="none" stroke="{d}" stroke-width="5"/>' if i % 2 else dot(0, 0, 6, d) + dot(14, -9, 4, d)
        elif what == 'brick':
            b, t = f'<path d="M-24 -9H22V10H-24z" fill="{d}"/>', rnd.uniform(-24, 24)
        elif what == 'hatch':
            b = ''.join(line([(j * 11 - 16, -10), (j * 11 - 22, 11)], 4.5, d) for j in range(4))
        else:
            b = line([(-24, 0), (0, 3), (24, 0)], 4.5, d) + ''.join(line([(j * 9, 2), (j * 9 + 7, -9)], 4, d) + line([(j * 9, 2), (j * 9 + 7, 12)], 4, d) for j in range(-2, 3))
        s += at(x, y, b, t)
    return s


def heap(k, c, d, rnd):
    """the loose soil in front of a find, and the lumps thrown out of the hole"""
    p = [(6, 574)] + [(x, 544 - 30 * math.sin(math.pi * x / 600) + rnd.uniform(-7, 7)) for x in range(60, 560, 48)] + [(594, 574), (520, 590), (400, 595), (200, 595), (80, 590)]
    s = shape(p, d, 6)
    for i in range(20):
        x = rnd.uniform(96, 504)
        s += at(x, rnd.uniform(546, 572), dot(0, 0, rnd.uniform(3, 6), c) if i % 3 else f'<path d="{A.curve(oval(0, 0, 13, 8, 8), True)}" fill="{c}" stroke="{INK}" stroke-width="3.4"/>', rnd.uniform(-30, 30))
    save(f'heap-{k}', 600, 600, s)
    s = ''
    for i in range(7):
        a = math.pi * (1.1 + .8 * i / 6)
        r = rnd.uniform(225, 280)
        s += at(300 + r * math.cos(a), 420 + r * math.sin(a) * 1.3, shape(oval(0, 0, rnd.uniform(9, 17), rnd.uniform(7, 12), 7), d, 4), rnd.uniform(0, 180))
    save(f'clod-{k}', 600, 600, s)


# ---------------------------------------------------------------- the root
def root():
    """nine lengths of one root. On a wide screen it swings from find to find; on a phone it passes behind each find and then keeps to the edge"""
    last = 11
    for k in range(1, last + 1):
        rnd = random.Random(k)
        w0, w1 = (46 - 3.6 * (k - 1), 46 - 3.6 * k) if k < last else (10, 2)
        x0, x1 = (1040, 400) if k % 2 else (400, 1040)
        for tall in (0, 1):
            if tall:
                e = 404 if k % 2 else -4
                W, H, u = 400, 1000, .44
                pts = [(200, -30), (200, 0), (200, 120), (200 + (e - 200) * .42, 262), (e, 350), (e, 500), (e, 650), (e, 780), (e, 895), (200 + (e - 200) * .4, 932), (200, 954), (200, 1000), (200, 1030)]
                pts = smooth(pts)
            else:
                W, H, u = 1440, 1000, 1
                pts = [(x0, -30)] + bez((x0, 0), (x0 + 30, 420), (x0 - 20, 560), (720, 700), 20) + bez((720, 700), (x1 + (720 - x1) * .5, 790), (x1, 830), (x1, 910), 14)[1:] + [(x1, 955), (x1, 1000), (x1, 1030)]
            m = len(pts) - 1
            L, R, side = [], [], ''
            for i, (x, y) in enumerate(pts):
                a, b = pts[max(0, i - 1)], pts[min(m, i + 1)]
                g = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
                h = (w0 + (w1 - w0) * i / m) / 2 * u * (1 + (.13 * math.sin(i * 1.9 + k) if 0 < i < m else 0))
                L.append((x + (b[1] - a[1]) / g * h, y - (b[0] - a[0]) / g * h))
                R.append((x - (b[1] - a[1]) / g * h, y + (b[0] - a[0]) / g * h))
                if 2 < i < m - 1 and i % 3 == k % 3 and w0 > 6 and not (tall and y > 200):   # a finer root leaves it on one side
                    q = 1 if (i // 3 + k) % 2 else -1
                    far = rnd.uniform(70, 150) * u
                    side += brush([(x, y), (x + q * far * .5, y + far * .35), (x + q * far * .8, y + far * .9), (x + q * far * 1.1, y + far * 1.3)], max(4, h * .9), INK, 1, .2)
                    side += brush([(x, y), (x + q * far * .5, y + far * .35), (x + q * far * .77, y + far * .84)], max(1.6, h * .9 - 5), '#8B4A26', 1, .1)
            s = side + shape(L + R[::-1], '#8B4A26', max(2.4, min(6, w0 * .16)) * (1 if not tall else .7))
            for i in range(2, m - 1, 2):
                (x, y), (z, t) = pts[i], pts[i + 1]
                if w0 > 14:
                    s += line([(x - 2, y), ((x + z) / 2 + 2, (y + t) / 2), (z - 2, t)], 2.6 if tall else 4, '#5E2F17')
            open(f'{A.OUT}root-{k}{"t" if tall else ""}.svg', 'w', encoding='utf8').write(
                f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" preserveAspectRatio="none" stroke-linecap="round" stroke-linejoin="round">{s}</svg>')


def smooth(p, k=4):
    out = []
    for i in range(len(p) - 1):
        a, b, c, d = p[max(0, i - 1)], p[i], p[i + 1], p[min(len(p) - 1, i + 2)]
        for j in range(k):
            t = j / k
            out.append(tuple(.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3) for q in (0, 1)))
    return out + [p[-1]]


# ---------------------------------------------------------------- the tree on top
def tree():
    rnd = random.Random(11)
    s = ''
    trunk = [(452, 1010), (466, 930), (470, 760), (474, 560), (478, 330), (522, 330), (527, 560), (532, 760), (538, 930), (560, 1010)]
    limbs = [((497, 620), (400, 560), (330, 520), (250, 470)), ((503, 560), (600, 520), (670, 470), (742, 410)), ((497, 470), (420, 400), (350, 330), (290, 270)), ((503, 430), (580, 360), (640, 270), (668, 200)), ((500, 380), (490, 280), (505, 180), (480, 100))]
    back, front = '', ''
    clumps = [(250, 450, 150), (738, 396, 150), (290, 260, 165), (668, 210, 160), (480, 110, 150), (480, 290, 170), (390, 390, 120), (610, 370, 125)]
    for i, (x, y, r) in enumerate(clumps):
        p = [(x + r * (1 + .1 * math.sin(j * 2.4 + i)) * math.cos(j / 15 * T), y + r * .74 * (1 + .1 * math.cos(j * 1.7 + i)) * math.sin(j / 15 * T)) for j in range(15)]
        back += shape(p, [DEEP, '#3E8A3A'][i % 2], 7)
    for lm in limbs:
        s += brush(bez(*lm), 32, INK, 1, .35) + brush(bez(*lm), 21, '#A8623A', 1, .35)
    s += shape(trunk, '#A8623A', 7)
    for i in range(30):
        y = 350 + i * 21
        x = 484 + rnd.uniform(0, 30)
        s += line([(x, y), (x + rnd.uniform(-4, 4), y + rnd.uniform(10, 22))], 4.5, '#6F3A1E')
    for i, (x, y, r) in enumerate(clumps):
        spots = []
        for _ in range(400):
            a, q = rnd.random() * T, r * math.sqrt(rnd.random()) * .98
            u, v = x + q * math.cos(a), y + q * .72 * math.sin(a)
            if all(math.hypot(u - c, v - d) > 40 for c, d in spots):
                spots.append((u, v))
        for j, (u, v) in enumerate(spots):
            front += at(u, v, A.leaf(rnd.uniform(48, 62), 30, [LEAF, '#8CC152', '#5BA544', '#A6D45F'][rnd.randrange(4)], 0, 3.4), math.degrees(math.atan2(v - y, u - x)) + rnd.uniform(-40, 40))
        for u, v in spots[::9]:
            front += at(u, v, '<use href="#f"/>', rnd.uniform(0, 70))
    save('tree', 1000, 1050, f'<defs><g id="f">{A.sal_flower(19)}</g></defs>' + at(0, 40, back + s + front))


def grass():
    rnd = random.Random(3)
    s, p = '', [(x, 92 + 8 * math.sin(x / 1440 * T * 2) + 3 * math.sin(x / 1440 * T * 7)) for x in range(-40, 1521, 40)]
    for i in range(150):
        x = i * 9.7
        h = rnd.uniform(22, 60) * (1 if i % 7 else 1.35)
        q = rnd.uniform(-14, 14)
        s += brush([(x, 100), (x + q * .3, 100 - h * .6), (x + q, 100 - h)], 13, INK, 1, .1) + brush([(x, 100), (x + q * .3, 100 - h * .6), (x + q * .9, 104 - h)], 7.5, ['#7DB955', '#5BA544', '#A6D45F'][i % 3], 1, .1)
    s += f'<path d="{A.curve(p)}V160H-40z" fill="#5BA544"/>' + line(p, 6)
    open(A.OUT + 'grass.svg', 'w', encoding='utf8').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="150" viewBox="0 0 1440 150" stroke-linecap="round" stroke-linejoin="round">{s}</svg>')


def tuft():
    """grass and a lip of turf, to sit where the trunk goes into the ground"""
    rnd = random.Random(8)
    s = '<path d="M18 96Q150 76 282 96Q262 132 214 128Q184 150 150 140Q112 152 84 130Q36 134 18 96z" fill="#5BA544"/>' + line([(40, 121), (62, 128), (84, 130), (112, 143), (150, 140), (186, 143), (214, 128), (240, 127), (260, 120)], 6)
    for i in range(34):
        x = 22 + i * 7.8
        h, q = rnd.uniform(34, 78), rnd.uniform(-16, 16)
        s += brush([(x, 104), (x + q * .3, 104 - h * .6), (x + q, 104 - h)], 13, INK, 1, .1) + brush([(x, 104), (x + q * .3, 104 - h * .6), (x + q * .9, 108 - h)], 7.5, ['#7DB955', '#5BA544', '#A6D45F'][i % 3], 1, .1)
    save('tuft', 300, 160, s + '<path d="M22 100Q150 92 278 100L270 112Q150 124 30 112z" fill="#5BA544"/>')


# ---------------------------------------------------------------- the finds
def beads():
    """twenty-eight beads. The last one is drawn apart, because it is threaded last"""
    s = f'<ellipse cx="300" cy="238" rx="226" ry="206" fill="none" stroke="{INK}" stroke-width="9"/><ellipse cx="300" cy="238" rx="226" ry="206" fill="none" stroke="#F6E3A8" stroke-width="4"/>'
    c = ['#D7392E', '#1F8A70', '#2F6FB3', '#F2F0E6', '#B94A2A', '#7DB955']
    for i in range(27):
        a = math.radians(90 + 24 + i * (312 / 26))
        x, y = 300 + 226 * math.cos(a), 238 + 206 * math.sin(a)
        f = c[i % 6]
        s += at(x, y, ring(0, 0, 21, f, 5) + dot(-7, -7, 4.5, CREAM if f != '#F2F0E6' else OCHRE), 0)
    save('beads', 600, 600, s)
    p = ''.join(at(300, 444, shape([(0, -22), (13, -44), (0, -60), (-13, -44)], '#D7392E', 4), i * 45) for i in range(8))
    save('bead28', 600, 600, p + ring(300, 444, 41, '#FFC600', 7) + ring(300, 444, 22, CREAM, 5) + ''.join(dot(300 + 31.5 * math.cos(i / 10 * T), 444 + 31.5 * math.sin(i / 10 * T), 3.4, INK) for i in range(10)))


def hockey():
    s = shape([(330, 20), (358, 24), (346, 200), (326, 400), (316, 470), (290, 526), (236, 540), (186, 516), (170, 470), (190, 456), (214, 484), (248, 492), (274, 470), (288, 400), (308, 200)], '#E2A558', 7)
    s += shape([(330, 20), (358, 24), (352, 120), (346, 200), (311, 196), (320, 110)], '#2F6FB3', 7)
    s += ''.join(line([(316 + i * 1.2, 180 - i * 24), (351 + i * .8, 168 - i * 24)], 5, CREAM) for i in range(6))
    s += ''.join(line([(300 - i * 4, 250 + i * 44), (318 - i * 4, 252 + i * 44)], 4) for i in range(5)) + line([(196, 490), (232, 518), (276, 508)], 4)
    save('stick', 600, 600, s)
    save('ball', 600, 600, ring(110, 498, 40, CREAM, 7) + line([(82, 480), (104, 492), (140, 480)], 4) + line([(80, 512), (108, 520), (138, 512)], 4) + dot(96, 474, 5, OCHRE))


def steel():
    s = poly([(176, 548), (206, 214), (394, 214), (424, 548)], '#FF8A1F', 8) + poly([(206, 214), (238, 180), (362, 180), (394, 214)], '#FFE27A', 8)
    s += f'<path d="M224 246L200 524H258L266 246z" fill="#FFC23D"/>' + ''.join(line([(300 + i * 34, 262 + i * 20), (304 + i * 36, 470 + i * 12)], 6, '#D9480F') for i in range(3))
    save('ingot', 600, 600, s)
    m = poly([(140, 556), (176, 150), (424, 150), (460, 556)], '#5F7F93', 9) + poly([(162, 150), (162, 110), (438, 110), (438, 150)], '#7FA0B3', 9)
    m += ''.join(line([(188 - i * 6, 220 + i * 78), (412 + i * 6, 220 + i * 78)], 6) for i in range(5)) + ''.join(ring(x, 130, 7, CREAM, 4) for x in (190, 245, 300, 355, 410))
    m += ''.join(shape([(x, 260), (x + 22, 260), (x + 22, 300), (x, 300)], '#7FA0B3', 6) for x in (134, 444)) + line([(238, 110), (238, 66), (362, 66), (362, 110)], 16) + line([(238, 110), (238, 66), (362, 66), (362, 110)], 7, '#C9D6DE')
    save('mould', 600, 600, m)
    rnd = random.Random(5)
    s = ''
    for i in range(16):
        a = math.pi * (1.06 + .88 * i / 15)
        r = rnd.uniform(200, 290)
        x, y = 300 + r * math.cos(a), 330 + r * math.sin(a)
        s += at(x, y, poly([(0, -15), (4, -4), (15, 0), (4, 4), (0, 15), (-4, 4), (-15, 0), (-4, -4)], ['#FFC600', '#FF8A1F', CREAM][i % 3], 3.4), rnd.uniform(0, 45), rnd.uniform(.7, 1.3).__round__(2))
    save('sparks', 600, 600, s)


def bow():
    b = bez((150, 40), (420, 110), (470, 400), (250, 560), 24)
    s = line([(150, 40), (250, 560)], 5) + brush(b, 36, INK, .5, .5) + brush(b, 23, '#C9772F', .4, .4)
    for i in (9, 10, 11, 12, 13):
        x, y = b[i]
        s += at(x, y, line([(-15, 0), (15, 0)], 8, INK) + line([(-12, 0), (12, 0)], 4, '#D7392E'), 80 - i * 4 + 90 - 72)
    save('bow', 600, 600, s)

    def arrow(x, turn, c):
        a = line([(0, -250), (0, 250)], 11) + line([(0, -246), (0, 246)], 4.6, '#F6E3A8') + poly([(0, -306), (19, -246), (0, -256), (-19, -246)], '#8FA7B5', 5)
        for q in (-1, 1):
            a += shape([(0, 160), (q * 25, 184), (q * 25, 246), (0, 226)], c, 5) + line([(q * 5, 186), (q * 20, 202)], 3) + line([(q * 5, 206), (q * 20, 222)], 3)
        return at(x, 290, a, turn)
    save('arrows', 600, 600, arrow(392, 11, '#D7392E') + arrow(452, 20, '#1F8A70') + arrow(338, 3, '#2F6FB3'))
    f = shape([(60, 474), (520, 432), (524, 468), (64, 512)], '#E8B85C', 7) + ''.join(at(200 + i * 48, 480 - i * 4.4, f'<ellipse rx="9" ry="7.4" fill="{INK}"/>') for i in range(6))
    f += ''.join(line([(x, 474 - (x - 60) * .091), (x + 3, 510 - (x - 60) * .091)], 7, c) for x, c in ((92, '#D7392E'), (104, '#D7392E'), (482, '#1F8A70'), (494, '#1F8A70'))) + ''.join(line([(92 + q, 511), (88 + q * 1.6, 552)], 5, '#D7392E') + dot(88 + q * 1.6, 556, 7, OCHRE) for q in (0, 14))
    save('flute', 600, 600, f)


def sprigs():
    def one(L, seed):
        rnd = random.Random(seed)
        stem = bez((0, 0), (10, -L * .4), (-14, -L * .7), (6, -L), 18)
        s = brush(stem, 17, INK, 1, .4) + brush(stem, 9, RUST, 1, .4)
        for i in range(3, 18, 2):
            x, y = stem[i]
            q = 1 if i % 4 == 3 else -1
            s += at(x, y, A.leaf(rnd.uniform(96, 126) * (1.12 - i / 40), 56, [LEAF, '#8CC152', '#A6D45F'][i % 3], 4, 5), (-90 + q * rnd.uniform(46, 66)))
        return s + at(stem[-1][0], stem[-1][1], A.leaf(92, 46, '#A6D45F', 4, 5), -88) + ''.join(at(stem[-1][0] + a, stem[-1][1] + b, A.sal_flower(25), a) for a, b in ((-30, 24), (28, 30), (2, 58)))
    save('sprig-1', 600, 600, at(300, 566, one(420, 2), 2))
    save('sprig-2', 600, 600, at(140, 566, one(290, 5), -12))
    save('sprig-3', 600, 600, at(464, 566, one(310, 8), 13))


def maluti():
    """one of Maluti's brick temples: curved eaves, a small spire and a front covered in terracotta panels"""
    B, D, L = '#D9693B', '#B94A2A', '#F0A35E'
    s = shape([(92, 566), (96, 520), (504, 520), (508, 566)], L, 7) + poly([(130, 520), (134, 290), (466, 290), (470, 520)], B, 7)
    s += shape([(98, 300), (190, 262), (300, 248), (410, 262), (502, 300), (480, 268), (420, 206), (360, 172), (300, 160), (240, 172), (180, 206), (120, 268)], D, 7)
    s += line([(110, 286), (200, 246), (300, 232), (400, 246), (490, 286)], 5, L) + line([(146, 246), (222, 206), (300, 194), (378, 206), (454, 246)], 5, L)
    s += shape([(262, 172), (268, 128), (284, 98), (300, 84), (316, 98), (332, 128), (338, 172)], B, 6) + line([(272, 142), (300, 134), (328, 142)], 4.5, L) + ring(300, 74, 12, OCHRE, 5) + line([(300, 62), (300, 34)], 7)
    s += shape([(228, 520), (230, 424), (246, 384), (272, 362), (300, 352), (328, 362), (354, 384), (370, 424), (372, 520)], D, 7) + shape([(250, 520), (252, 432), (268, 398), (300, 378), (332, 398), (348, 432), (350, 520)], '#5A2116', 5)
    for x in (152, 188, 382, 418):                          # panels, each with its own little pattern
        for i in range(5):
            y = 316 + i * 40
            s += poly([(x, y), (x + 30, y), (x + 30, y + 31), (x, y + 31)], L, 4)
            c = (i + x // 36) % 4
            s += [ring(x + 15, y + 15.5, 7, D, 3.4), line([(x + 7, y + 24), (x + 15, y + 8), (x + 23, y + 24)], 4), ''.join(dot(x + 9 + q * 12, y + 10 + r * 11, 2.8, INK) for q in (0, 1) for r in (0, 1)), at(x + 15, y + 15.5, poly([(0, -10), (9, 0), (0, 10), (-9, 0)], CREAM, 3.4))][c]
    for i in range(9):
        a = math.radians(196 + i * 18.5)
        s += dot(300 + 88 * math.cos(a), 442 + 102 * math.sin(a), 5, L)
    save('maluti', 600, 600, s)
    # the falcon that got lost, wings half shut, about to sit down on the spire
    f = shape([(0, 0), (-26, -34), (-86, -58), (-150, -50), (-122, -30), (-136, -18), (-104, -6), (-112, 8), (-64, 16), (-28, 22)], '#8B4A26', 5)
    f += shape([(0, 0), (24, -40), (78, -74), (142, -78), (118, -54), (134, -44), (104, -26), (112, -12), (66, 6), (28, 20)], '#A8623A', 5)
    f += ''.join(line([(q * (44 + i * 24), -22 - i * 9 - (8 if q > 0 else 0)), (q * (54 + i * 24), 2 - i * 11 - (8 if q > 0 else 0))], 4) for q in (-1, 1) for i in range(3))
    f += shape([(-22, 58), (0, 48), (22, 58), (14, 92), (0, 84), (-14, 92)], '#8B4A26', 5) + shape([(-23, 6), (-16, -28), (0, -40), (16, -28), (23, 6), (14, 52), (-14, 52)], '#F6E3A8', 5)
    f += ''.join(line([(-9 + (i % 2) * 5, 4 + i * 10), (-3 + (i % 2) * 5, 10 + i * 10), (4 + (i % 2) * 5, 4 + i * 10)], 3.4) for i in range(4))
    f += shape([(-17, -32), (-12, -56), (2, -64), (17, -54), (19, -34), (2, -26)], '#8B4A26', 5) + poly([(17, -52), (35, -42), (18, -38)], OCHRE, 4) + dot(7, -49, 4.6, CREAM) + dot(8, -49, 2.4, INK) + ''.join(line([(q, 52), (q, 70)], 5, OCHRE) for q in (-6, 7))
    save('falcon', 340, 200, at(176, 96, f))


def gems():
    for k, (a, b, c) in enumerate((('#C8F1FA', '#FFFFFF', '#7FD0E6'), ('#D9EFF0', '#F4FBFA', '#A9CFD2')), 1):
        s = poly([(20, 84), (64, 24), (176, 24), (220, 84), (120, 214)], a, 7)
        s += poly([(64, 24), (90, 84), (120, 24)], b, 4) + poly([(120, 24), (150, 84), (176, 24)], b, 4) + poly([(20, 84), (90, 84), (120, 214)], c, 4) + poly([(150, 84), (220, 84), (120, 214)], c, 4) + poly([(90, 84), (150, 84), (120, 214)], b, 4) + line([(20, 84), (220, 84)], 5)
        save(f'gem-{k}', 240, 236, s)
    s = ''.join(at(x, y, poly([(0, -r), (r * .18, -r * .18), (r, 0), (r * .18, r * .18), (0, r), (-r * .18, r * .18), (-r, 0), (-r * .18, -r * .18)], '#FFC600', 4)) for x, y, r in ((40, 44, 30), (206, 36, 22), (224, 150, 26), (24, 168, 18)))
    save('gleam', 240, 236, s)
    p = [(20, 440), (70, 352), (150, 330), (300, 318), (450, 330), (530, 352), (580, 440), (540, 532), (420, 566), (300, 574), (180, 566), (60, 532)]
    s = shape(p, '#C2264B', 8) + shape([(300 + (x - 300) * .87, 448 + (y - 448) * .83) for x, y in p], '#C2264B', 4, '#FFC600')
    s += ''.join(at(300 + 252 * math.cos(i / 22 * T), 448 + 106 * math.sin(i / 22 * T), dot(0, 0, 5, '#FFC600')) for i in range(22)) + ''.join(line([(x, 326 + abs(x - 300) * .1), (x + (x - 300) * .05, 306 + abs(x - 300) * .1)], 6, '#FFC600') for x in range(130, 480, 20))
    save('cloth', 600, 600, s)


def asur():
    """a clay furnace no taller than a child, with the fire showing at its foot"""
    s = shape([(150, 566), (172, 470), (204, 330), (232, 236), (240, 196), (300, 186), (360, 196), (368, 236), (396, 330), (428, 470), (450, 566)], '#C96F43', 8)
    s += shape([(228, 206), (262, 188), (300, 184), (338, 188), (372, 206), (338, 224), (300, 228), (262, 224)], '#5A2116', 7)
    for i, (y, w) in enumerate(((270, 74), (330, 92), (392, 108))):
        s += line([(300 - w, y + 4), (300, y + 16), (300 + w, y + 4)], 6)
        s += ''.join(dot(300 + (j - 3) * w * .28, y + 32 - abs(j - 3) * 2.6, 5.4, CREAM) for j in range(7))
    s += shape([(236, 566), (240, 500), (264, 462), (300, 450), (336, 462), (360, 500), (364, 566)], '#5A2116', 8)
    for x, y, t in ((94, 552, 8), (62, 526, -20), (498, 548, -10), (540, 556, 24), (520, 520, 6)):   # charcoal
        s += at(x, y, shape(oval(0, 0, 32, 17, 7), '#4A4440', 5) + line([(-14, -3), (12, -5)], 4, '#9A8F88'), t)
    save('furnace', 600, 600, s)

    def fl(h, w, c):
        return shape([(0, 0), (-w, -h * .3), (-w * .5, -h * .62), (-w * .1, -h * .55), (0, -h), (w * .44, -h * .6), (w, -h * .34)], c, 5)
    save('fire', 600, 600, at(300, 566, fl(104, 50, '#F2652A') + at(2, 0, fl(68, 30, '#FFC23D'))))
    save('blaze', 600, 600, at(300, 214, at(-30, 0, fl(104, 24, '#F2652A'), -8) + at(30, 0, fl(118, 25, '#F2652A'), 7) + fl(166, 34, '#FF8A1F') + fl(100, 18, '#FFE27A')))


def stones():
    C = ['#8E83A8', '#A396BE', '#7D7298']
    s = ''
    for x, w, h, t, c in ((74, 76, 214, -4, 0), (190, 92, 330, 3, 1), (412, 98, 356, -3, 2), (524, 82, 250, 5, 0)):
        p = [(-w * .52, 20), (-w * .46, -h * .4), (-w * .34, -h * .86), (-w * .05, -h), (w * .3, -h * .9), (w * .48, -h * .45), (w * .54, 20)]
        b = shape(p, C[c], 7) + line([(-w * .2, -h * .72), (-w * .26, -h * .5), (-w * .2, -h * .34)], 5) + line([(w * .16, -h * .5), (w * .22, -h * .26)], 5) + ''.join(dot(w * u, -h * v, 5, '#D9CFEA') for u, v in ((.05, .8), (.2, .7), (-.06, .22), (.1, .13)))
        s += at(x, 548, b, t)
    s += at(300, 560, shape([(-84, 0), (-78, -34), (-30, -46), (36, -44), (82, -30), (88, 0)], C[1], 7) + line([(-40, -22), (10, -26)], 5))
    save('stones', 600, 600, s)
    s = ring(300, 268, 74, '#FFC600', 7) + ''.join(at(300, 268, (poly([(-11, -92), (11, -92), (0, -132)], '#FF8A1F', 5) if i % 2 else line([(0, -94), (0, -118)], 8, '#FF8A1F')), i * 18) for i in range(20)) + ring(300, 268, 48, '#FFE27A', 5) + ''.join(dot(300 + 31 * math.cos(i / 9 * T), 268 + 31 * math.sin(i / 9 * T), 4.4, INK) for i in range(9))
    save('sun', 600, 600, s)


def fossil():
    G, H = '#8FA39A', '#A9BBB0'
    p = [(50, 470), (40, 300), (96, 150), (220, 84), (380, 78), (506, 150), (562, 296), (540, 462), (430, 548), (300, 566), (160, 548)]
    s = shape(p, G, 9) + shape([(300 + (x - 300) * .9, 322 + (y - 322) * .9) for x, y in p], H, 5)
    stem = bez((180, 500), (230, 400), (300, 260), (420, 130), 30)

    def frond(ink, w):
        f = brush(stem, w * 2.2, ink, 1, .3)
        for i in range(3, 30):
            x, y = stem[i]
            a = math.degrees(math.atan2(stem[i][1] - stem[i - 1][1], stem[i][0] - stem[i - 1][0]))
            L = 108 * math.sin(math.pi * (i + 1) / 33) ** .7
            f += ''.join(at(x, y, f'<path d="{A.curve([(0, 0), (L * .5, -5), (L, 0), (L * .5, 5)], True)}" fill="{ink}"/>', a + q * 62) for q in (-1, 1))
        return f
    s += at(4, 5, frond('#CFDCD2', 7)) + frond('#3E4F45', 7)
    s += line([(86, 300), (120, 330), (116, 380)], 5) + line([(500, 380), (470, 420), (440, 470)], 5) + ''.join(dot(x, y, 5, G) for x, y in ((130, 220), (460, 300), (400, 480), (110, 430)))
    save('fossil', 600, 600, s)
    # the other half of the same stone, lifted off by the hammer
    s = shape(p, '#7E938A', 9) + ''.join(line(q, 6) for q in ([(150, 180), (210, 240), (190, 330)], [(400, 130), (430, 210), (520, 250)], [(120, 460), (240, 470), (300, 520)], [(420, 480), (440, 400), (510, 360)]))
    s += ''.join(dot(x, y, r, G) for x, y, r in ((260, 170, 10), (330, 210, 7), (300, 330, 12), (370, 300, 8), (240, 400, 9), (350, 420, 11), (470, 300, 7), (140, 350, 8)))
    save('lid', 600, 600, s)


def places():
    """the forts, the palace and the bungalow, for the list of places to go and stand in"""
    W, D, L = '#D98A54', '#B8653A', '#F0B27A'
    s = poly([(30, 548), (30, 330), (150, 330), (150, 548)], D, 7) + poly([(450, 548), (450, 330), (570, 330), (570, 548)], D, 7) + poly([(140, 548), (152, 190), (448, 190), (460, 548)], W, 8)
    for x0, k, y in ((30, 4, 330), (450, 4, 330), (150, 9, 190)):
        s += ''.join(shape([(x0 + i * 33.4, y + 4), (x0 + i * 33.4, y - 26), (x0 + i * 33.4 + 13, y - 42), (x0 + i * 33.4 + 26, y - 26), (x0 + i * 33.4 + 26, y + 4)], L, 5) for i in range(k if k == 9 else 3 + (x0 > 0)) if x0 + i * 33.4 < 560)
    s += '<path d="M218 548V420Q222 344 300 316Q378 344 382 420V548z" fill="%s" stroke="%s" stroke-width="7"/><path d="M246 548V428Q250 372 300 350Q350 372 354 428V548z" fill="#5A2116" stroke="%s" stroke-width="6"/>' % (L, INK, INK) + line([(150, 292), (450, 292)], 6) + line([(151, 224), (449, 224)], 6)
    s += ''.join(f'<path d="M{x} 280V256Q{x + 11} 236 {x + 22} 256V280z" fill="#5A2116" stroke="{INK}" stroke-width="5"/>' for x in (172, 219, 266, 313, 360, 407)) + ''.join(line([(x, y), (x + 34, y)], 4.5) for x, y in ((168, 360), (176, 440), (160, 500), (408, 380), (404, 470), (52, 400), (90, 470), (478, 420), (514, 500)))
    save('fort', 600, 600, s + line([(10, 550), (590, 550)], 8))
    s = poly([(60, 548), (60, 150), (92, 128), (120, 152), (168, 146), (190, 110), (236, 96), (268, 126), (320, 120), (352, 152), (400, 150), (430, 196), (470, 200), (486, 262), (536, 280), (540, 548)], '#E9A46B', 8)
    s += ''.join(line([(60, y), (e, y)], 6) for y, e in ((230, 474), (312, 538), (394, 540), (472, 540)))
    for j, (y, k) in enumerate(((166, 3), (246, 5), (328, 6), (410, 6), (486, 6))):
        s += ''.join(shape([(x, y + 48), (x, y + 18), (x + 17, y), (x + 34, y + 18), (x + 34, y + 48)], '#5A2116', 5) for x in [84 + i * 76 for i in range(k)])
    s += at(236, 98, A.leaf(48, 26, LEAF, 0, 4), -70) + at(240, 98, A.leaf(42, 24, '#A6D45F', 0, 4), -25) + at(500, 268, A.leaf(44, 24, LEAF, 0, 4), -60)
    save('palace', 600, 600, s + line([(20, 550), (580, 550)], 8))
    s = poly([(96, 548), (96, 340), (504, 340), (504, 548)], '#FFF3C4', 7) + poly([(40, 350), (150, 200), (450, 200), (560, 350)], '#D7392E', 8) + poly([(390, 208), (390, 130), (438, 130), (438, 208)], '#B94A2A', 7)
    s += ''.join(line([(150 + i * 37.5 - (4 - i) * 0 + q * (i - 4) * 9.4, 212 + q * 44), (150 + i * 37.5 + (q + 1) * (i - 4) * 9.4, 212 + (q + 1) * 44)], 4) for i in range(1, 8) for q in range(3)) + ''.join(line([(150 - q * 32, 200 + q * 44), (450 + q * 32, 200 + q * 44)], 4) for q in (1, 2))
    s += poly([(262, 548), (262, 400), (338, 400), (338, 548)], '#1F8A70', 6) + dot(324, 478, 6, OCHRE) + ''.join(poly([(x, 400), (x + 76, 400), (x + 76, 470), (x, 470)], '#BFE6F5', 6) + line([(x + 38, 402), (x + 38, 468)], 5) + line([(x + 2, 435), (x + 74, 435)], 5) for x in (142, 382))
    s += ''.join(at(x, y, ''.join(at(0, 0, shape([(0, 0), (12, -12), (22, 0), (12, 12)], '#F2557A', 3.4), i * 72) for i in range(5)) + dot(0, 0, 5, OCHRE)) for x, y in ((66, 500), (104, 526), (44, 536), (534, 510), (498, 534), (560, 540)))
    save('bungalow', 600, 600, s + line([(20, 552), (580, 552)], 8))


def beach():
    """the first land coming up out of the sea, and the sand it left"""
    p = [(0, 330), (70, 250), (150, 214), (230, 150), (330, 122), (420, 60), (520, 40), (610, 88), (700, 104), (800, 172), (900, 200), (980, 262), (1080, 330)]
    s = f'<path d="{A.curve(p)}V420H0z" fill="#E08A5B"/>' + line(p, 8)
    for q, c in (([(120, 300), (260, 240), (420, 190), (560, 150), (700, 200), (860, 270), (960, 310)], '#F6C08A'), ([(210, 330), (380, 270), (540, 232), (700, 280), (840, 330)], '#C96F43')):
        s += line(q, 22, c)
    s += ''.join(line([(x, y), (x + 16, y + 30)], 6) for x, y in ((250, 176), (340, 160), (440, 92), (540, 76), (640, 124), (740, 166), (840, 214), (500, 130), (590, 118), (400, 130)))
    s += ''.join(dot(x, y, 7, CREAM) for x, y in ((470, 210), (510, 196), (552, 192), (594, 200), (636, 214)))
    save('land', 1080, 400, s)
    for name, top, d in (('wave-1', '#2F9DC2', 0), ('wave-2', '#5CC3DC', 60), ('wave-3', '#8FDDE9', 25)):
        q = [(x, 40 + 13 * math.sin((x + d) / 240 * T)) for x in range(-30, 511, 30)]
        w = f'<path d="{A.curve(q)}V190H-30z" fill="{top}"/>' + line(q, 6) + line([(x, y + 15) for x, y in q], 6, CREAM)
        for i in range(4):
            x = 40 + i * 120
            w += line([(x, 92 + (i % 2) * 34), (x + 22, 84 + (i % 2) * 34), (x + 44, 92 + (i % 2) * 34)], 5, CREAM)
        save(name, 480, 190, w)
    q = [(x, 34 + 15 * math.sin(x / 720 * T) + 5 * math.sin(x / 180 * T)) for x in range(-30, 751, 30)]
    rnd = random.Random(9)
    s = f'<path d="{A.curve(q)}V400H-30z" fill="#FFE49A"/>' + line(q, 6) + line([(x, y + 14) for x, y in q], 7, CREAM)
    s += ''.join(dot(rnd.uniform(8, 712), rnd.uniform(74, 390), rnd.uniform(2.4, 5), '#EDBE5C') for _ in range(74)) + ''.join(line([(x, y), (x + 40, y - 7), (x + 80, y), (x + 120, y - 7)], 4.5, '#EDBE5C') for x, y in ((50, 120), (420, 150), (230, 230), (560, 300), (90, 330)))
    save('sand', 720, 400, s)


if __name__ == '__main__':
    for f in (soil, root, tree, grass, tuft, beads, hockey, steel, bow, sprigs, maluti, gems, asur, stones, fossil, places, beach):
        f()
