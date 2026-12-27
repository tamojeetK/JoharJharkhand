#!/usr/bin/env python3
"""Draws the pictures for festivals.html into img/fest/. Run it from the project folder: python3 tools/festival-art.py
Flat colour, a black brush line, dots and hatching, in the same ink, cream, ochre and rust as the painted frames (img/sohrai-*.svg).
Every shape is worked out here; nothing is traced from a photograph or from anybody's painting."""
import math
import os
import random

OUT = 'img/fest/'
INK, CREAM, OCHRE, RUST = '#1C1410', '#FFF9EC', '#EBAE3C', '#B94A2A'
LEAF, DEEP, PINK, BLUE, SUN, SKIN = '#6FAE4E', '#2F7A3B', '#E4568A', '#2F8FB3', '#FFCF33', '#8A4B2E'
T = math.tau


def n(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def curve(p, closed=False):
    """a smooth line through the points"""
    k, d = len(p), f'M{n(p[0][0])} {n(p[0][1])}'
    for i in range(k if closed else k - 1):
        a, b, c, e = (p[(i + j) % k] if closed else p[max(0, min(k - 1, i + j))] for j in (-1, 0, 1, 2))
        d += f'C{n(b[0] + (c[0] - a[0]) / 6)} {n(b[1] + (c[1] - a[1]) / 6)} {n(c[0] - (e[0] - b[0]) / 6)} {n(c[1] - (e[1] - b[1]) / 6)} {n(c[0])} {n(c[1])}'
    return d + ('z' if closed else '')


def shape(p, fill, w=5, ink=INK, closed=True):
    return f'<path d="{curve(p, closed)}" fill="{fill}" stroke="{ink}" stroke-width="{n(w)}"/>'


def line(p, w=5, ink=INK):
    return f'<path d="{curve(p)}" fill="none" stroke="{ink}" stroke-width="{n(w)}"/>'


def poly(p, fill, w=5, ink=INK):
    return f'<path d="M{"L".join(f"{n(x)} {n(y)}" for x, y in p)}z" fill="{fill}" stroke="{ink}" stroke-width="{n(w)}"/>'


def brush(p, w, ink=INK, a=0.15, b=0.25):
    """one stroke of a loaded brush: thin where it lands, thick in the middle, thin where it lifts. a and b are the two ends"""
    q = []
    for i in range(len(p) - 1):
        for j in range(6):
            t = j / 6
            q.append((p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t))
    q.append(p[-1])
    L, R, k = [], [], len(q) - 1
    for i, (x, y) in enumerate(q):
        u, v = q[max(0, i - 1)], q[min(k, i + 1)]
        g = math.hypot(v[0] - u[0], v[1] - u[1]) or 1
        t = i / k
        h = w / 2 * (a + (1 - a) * math.sin(min(1, t / 0.5) * math.pi / 2) if t < 0.5 else b + (1 - b) * math.cos((t - 0.5) / 0.5 * math.pi / 2))
        L.append((x + (v[1] - u[1]) / g * h, y - (v[0] - u[0]) / g * h))
        R.append((x - (v[1] - u[1]) / g * h, y + (v[0] - u[0]) / g * h))
    return f'<path d="{curve((L + R[::-1])[::2], True)}" fill="{ink}"/>'


def dot(x, y, r, fill=CREAM):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{fill}"/>'


def ring(x, y, r, fill, w=4):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{fill}" stroke="{INK}" stroke-width="{n(w)}"/>'


def at(x, y, body, turn=0, size=1, flip=False):
    s = f' scale({n(-size) if flip else size} {size})' if size != 1 or flip else ''
    return f'<g transform="translate({n(x)} {n(y)})' + (f' rotate({n(turn)})' if turn else '') + s + f'">{body}</g>'


def along(p, step, f):
    """call f at even steps along a run of straight pieces"""
    out, left = '', 0
    for (x, y), (u, v) in zip(p, p[1:]):
        g = math.hypot(u - x, v - y)
        while left <= g:
            out += f(x + (u - x) * left / g, y + (v - y) * left / g)
            left += step
        left -= g
    return out


def bez(a, b, c, d, k=16):
    return [tuple((1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i] for i in (0, 1)) for t in (j / k for j in range(k + 1))]


def oval(x, y, a, b, k=12, turn=0):
    c, s = math.cos(turn), math.sin(turn)
    return [(x + a * math.cos(i / k * T) * c - b * math.sin(i / k * T) * s, y + a * math.cos(i / k * T) * s + b * math.sin(i / k * T) * c) for i in range(k)]


def save(name, w, h, body, view=None):
    v = view or f'0 0 {w} {h}'
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{v}" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
    open(OUT + name + '.svg', 'w', encoding='utf8').write(s)
    print(f'{name:12} {len(s) / 1024:.0f} KB')


# ---------------------------------------------------------------- leaves and flowers
def leaf(L, W, fill=LEAF, veins=5, w=4, tip=0.0):
    """a leaf lying along +x from its stalk at 0,0"""
    p = [(0, 0), (L * .16, -W * .42), (L * .45, -W * .5), (L * .78, -W * .3), (L, tip), (L * .78, W * .3), (L * .45, W * .5), (L * .16, W * .42)]
    s = shape(p, fill, w)
    for i in range(veins):
        x = L * (.16 + .62 * i / max(1, veins - 1))
        h = W * .34 * math.sin(math.pi * min(1, (x / L) * .9 + .12))
        s += line([(x, 0), (x + L * .08, -h)], w * .5) + line([(x, 0), (x + L * .08, h)], w * .5)
    return s + brush([(-2, 0), (L * .5, 1), (L * .95, tip)], w * 1.1)


def sal_flower(r=34):
    """five narrow, twisted petals, pale as butter"""
    s = ''
    for i in range(5):
        a = i / 5 * 360 - 90
        s += at(0, 0, shape([(0, 0), (r * .35, -r * .2), (r * .8, -r * .17), (r * 1.1, r * .1), (r * .72, r * .16), (r * .3, r * .15)], '#FFF3C4', 3) + line([(r * .2, 0), (r * .8, 0)], 1.6, '#C98F1E'), a)
    return s + ring(0, 0, r * .2, OCHRE, 2.6) + ''.join(dot(r * .1 * math.cos(i * T / 5), r * .1 * math.sin(i * T / 5), 1.4, INK) for i in range(5))


def sal_branch():
    rnd = random.Random(4)
    s, bloom = f'<defs><g id="f">{sal_flower(27)}</g></defs>', ''
    main = bez((-20, 40), (240, 30), (470, 130), (640, 330))
    twigs = [bez((150, 45), (210, 120), (230, 210), (200, 330)), bez((330, 85), (420, 110), (560, 60), (740, 110)), bez((430, 135), (440, 230), (420, 330), (360, 440)), bez((560, 230), (640, 220), (740, 250), (830, 340))]
    for t in twigs:
        s += brush(t, 13, RUST, .8, .3)
    s += brush(main, 24, RUST, 1, .3)
    spots = [(main[-1], 62), (twigs[0][-1], 100), (twigs[1][-1], 20), (twigs[2][-1], 118), (twigs[3][-1], 55)]
    for t, base in ((twigs[0], 95), (twigs[1], 15), (twigs[2], 105), (twigs[3], 40), (main, 38)):
        for i, side in ((5, 1), (8, -1), (11, 1), (13, -1)):
            x, y = t[i]
            s += at(x, y, leaf(rnd.uniform(118, 150), 66, [LEAF, '#8CC152', DEEP][rnd.randrange(3)], 5), base + side * rnd.uniform(48, 70))
    for (x, y), a in spots:
        s += at(x, y, leaf(150, 76, '#8CC152', 6), a)
        for i in range(7):
            b = a + (i - 3) * 23
            d = 66 + (i % 2) * 34
            s += line([(x, y), (x + d * math.cos(math.radians(b)), y + d * math.sin(math.radians(b)))], 3.4, DEEP)
            bloom += at(x + d * math.cos(math.radians(b)), y + d * math.sin(math.radians(b)), '<use href="#f"/>', rnd.uniform(0, 70))
    s += bloom
    save('sal-branch', 960, 640, s, '0 -40 960 640')


# ---------------------------------------------------------------- Sarhul: two pots of water
def pot(fill=RUST, water=True):
    p = [(-56, -132), (-62, -108), (-104, -74), (-126, -8), (-104, 62), (-52, 100), (52, 100), (104, 62), (126, -8), (104, -74), (62, -108), (56, -132)]
    s = shape(p, fill, 7)
    for y, r in ((-52, 114), (34, 118)):
        s += line([(-r, y - 6), (-r * .5, y + 10), (0, y + 14), (r * .5, y + 10), (r, y - 6)], 5, CREAM)
    for i in range(9):
        x = -100 + i * 25
        y = -8 + 14 * (1 - (x / 110) ** 2)
        s += poly([(x - 11, y + 20), (x, y - 20), (x + 11, y + 20)], OCHRE if i % 2 else CREAM, 3)
    s += along([(-84, 66), (-40, 82), (40, 82), (84, 66)], 17, lambda x, y: dot(x, y, 4))
    s += f'<ellipse cx="0" cy="-134" rx="66" ry="17" fill="{OCHRE}" stroke="{INK}" stroke-width="7"/>'
    if water:
        s += f'<ellipse cx="0" cy="-134" rx="48" ry="9" fill="{BLUE}" stroke="{INK}" stroke-width="4"/>' + line([(-22, -135), (-4, -132), (18, -136)], 3, CREAM)
    return s


def pots():
    g = f'<ellipse cx="300" cy="352" rx="282" ry="26" fill="{DEEP}" opacity=".28"/>'
    save('pots', 600, 390, g + at(168, 246, pot()) + at(428, 246, pot('#C9603A')) + at(300, 336, leaf(120, 54, LEAF), 172) + at(330, 344, sal_flower(28), 20) + at(278, 352, sal_flower(24), 50))


# ---------------------------------------------------------------- Tusu: a choudal, a tower of coloured paper
def paper_flower(r, a, b):
    s = ''.join(at(0, 0, shape([(0, 0), (r * .5, -r * .3), (r, 0), (r * .5, r * .3)], a, 3), i * 45) for i in range(8))
    return s + ring(0, 0, r * .34, b, 3)


def fringe(x0, x1, y, h, cols, w=16):
    k = max(1, round((x1 - x0) / w))
    w = (x1 - x0) / k
    s = ''.join(poly([(x0 + i * w, y), (x0 + (i + 1) * w, y), (x0 + (i + .5) * w, y + h)], cols[i % len(cols)], 2.6) for i in range(k))
    return s + line([(x0, y), (x1, y)], 5)


def tier(w, h, wall, trim, arch):
    """one storey, standing on 0,0"""
    s = poly([(-w / 2, 0), (-w / 2, -h), (w / 2, -h), (w / 2, 0)], wall, 5)
    k = 3
    a = w / k * .3
    for i in range(k):
        x = (i - 1) * w / k
        s += f'<path d="M{n(x - a)} 0V{n(-h * .48)}A{n(a)} {n(a)} 0 0 1 {n(x + a)} {n(-h * .48)}V0z" fill="{arch}" stroke="{INK}" stroke-width="4"/>'
        s += dot(x, -h * .4, a * .36, SUN) + line([(x, -h * .4 + a * .5), (x, -5)], 2.6, SUN)
    for i in range(k + 1):
        x = -w / 2 + i * w / k
        s += line([(x, 0), (x, -h)], 8, INK) + line([(x, -2), (x, -h + 2)], 3.4, trim)
    return s


def roof(w, h, up, cols):
    """an eave that turns up at both ends, hung with paper points"""
    e = w / 2
    p = f'M{n(-e - 22)} {n(-14)}Q{n(-e)} 4 {n(-e + 30)} 2H{n(e - 30)}Q{n(e)} 4 {n(e + 22)} -14L{n(up / 2)} {n(-h)}H{n(-up / 2)}z'
    s = fringe(-e + 6, e - 6, 2, 24, cols) + f'<path d="{p}" fill="{cols[0]}" stroke="{INK}" stroke-width="5"/>'
    for i in range(1, 4):
        t = i / 4
        half = e + (up / 2 - e) * t - 12
        s += along([(-half, -h * t), (half, -h * t)], 17, lambda x, y: dot(x, y, 3.6, CREAM))
    for q in (-1, 1):
        s += line([(q * (e + 22), -14), (q * (e + 24), 14)], 3) + ring(q * (e + 24), 20, 7, SUN, 3)
    return s


def choudal():
    s, x, y = '', 260, 640
    s += ''.join(line([(20, y + 8 + i * 11), (500, y + 8 + i * 11)], 13, INK) + line([(22, y + 8 + i * 11), (498, y + 8 + i * 11)], 7, OCHRE) for i in range(2))
    for w, h, wall, trim, arch, up, rh, cols in ((330, 128, '#F6E27A', PINK, BLUE, 250, 62, [PINK, CREAM, SUN, DEEP]), (232, 108, '#8FD0E0', SUN, PINK, 166, 54, [SUN, PINK, CREAM, BLUE]), (148, 92, '#F59AB8', CREAM, DEEP, 84, 48, [LEAF, SUN, CREAM, PINK])):
        s += at(x, y, tier(w, h, wall, trim, arch))
        y -= h
        s += at(x, y, roof(w + 40, rh, up, cols))
        for q in (-1, 1):
            s += at(x + q * (w / 2 - 4), y - 10, paper_flower(20, CREAM if w > 200 else SUN, RUST))
        y -= rh
    s += at(x, y, shape([(-34, 0), (-44, -26), (-20, -58), (0, -96), (20, -58), (44, -26), (34, 0)], PINK, 5) + line([(-38, -24), (0, -16), (38, -24)], 4, CREAM) + along([(-24, -38), (24, -38)], 12, lambda a, b: dot(a, b, 3.4, SUN)))
    s += line([(x, y - 94), (x, y - 128)], 6)
    s += poly([(x, y - 128), (x + 62, y - 116), (x, y - 98)], SUN, 4)
    for q, c in ((-1, LEAF), (1, PINK)):
        s += line([(x + q * 236, 640), (x + q * 214, 440)], 6) + poly([(x + q * 214, 440), (x + q * 214 + 54, 452), (x + q * 214 + 2, 472)], c, 4)
        s += line([(x + q * 215, 446), (x + q * 150, 418), (x + q * 134, 360)], 3)
    save('choudal', 560, 690, s, '-20 -14 560 690')


def water(name, top, back, seed):
    """a strip that repeats every 720"""
    rnd = random.Random(seed)
    W, H, k = 720, 170, 6
    d = f'M0 30' + ''.join(f'q{n(W / k / 4)} -26 {n(W / k / 2)} 0t{n(W / k / 2)} 0' for _ in range(k))
    s = f'<path d="{d}V{H}H0z" fill="{back}"/><path d="{d}" fill="none" stroke="{INK}" stroke-width="5"/>'
    for r in range(3):
        for i in range(k):
            x, y = (i + .5 * (r % 2) + .18) * W / k, 62 + r * 34
            c = [(x, y), (x + 14, y - 11), (x + 32, y - 9), (x + 42, y + 2), (x + 62, y + 3)]
            for o in ((0, -W) if x + 66 > W else (0,)):
                s += line([(a + o, b) for a, b in c], 3.6 if r else 4.4, top if (i + r) % 3 else CREAM)
    save(name, W, H, s)


# ---------------------------------------------------------------- Chhau: the mask
def mask():
    s, X, Y = '', 400, 500
    cy = Y - 104
    def arch(r, k, bump, fill, w=6):                           # a half round with a scalloped edge
        d = f'M{n(X - r)} {n(cy + 24)}'
        for i in range(k):
            u, v = math.pi + i / k * math.pi, math.pi + (i + 1) / k * math.pi
            m = (u + v) / 2
            d += f'Q{n(X + (r + bump) * math.cos(m) * 1.02)} {n(cy + (r + bump) * math.sin(m) * 1.12)} {n(X + r * math.cos(v))} {n(cy + r * math.sin(v) * 1.1 + (24 if i == k - 1 else 0))}'
        return f'<path d="{d}z" fill="{fill}" stroke="{INK}" stroke-width="{w}"/>'
    def round_(r, k, f, off=0.0):
        return ''.join(f(X + r * math.cos(math.pi + (i + .5 + off) / k * math.pi), cy + r * math.sin(math.pi + (i + .5 + off) / k * math.pi) * 1.1, i) for i in range(k))
    s += arch(318, 13, 44, PINK) + round_(322, 13, lambda x, y, i: ring(x, y, 12, SUN, 4) + dot(x, y, 4, RUST))
    s += arch(286, 13, 0, CREAM, 5) + round_(272, 27, lambda x, y, i: dot(x, y, 6, RUST if i % 2 else BLUE))
    s += arch(256, 11, 14, LEAF, 6) + round_(236, 9, lambda x, y, i: at(x, y, paper_flower(25, CREAM if i % 2 else SUN, RUST), i * 20))
    s += arch(206, 9, 0, OCHRE, 7) + round_(194, 15, lambda x, y, i: ring(x, y, 9, CREAM if i % 2 else PINK, 4))
    s += at(X, cy - 330 * 1.1 - 22, shape([(-30, 26), (-38, -4), (-14, -34), (0, -66), (14, -34), (38, -4), (30, 26)], SUN, 6) + ring(0, -2, 11, RUST, 4))
    face = [(X, Y - 236), (X + 92, Y - 222), (X + 160, Y - 150), (X + 180, Y - 40), (X + 160, Y + 84), (X + 104, Y + 182), (X + 40, Y + 232), (X, Y + 240), (X - 40, Y + 232), (X - 104, Y + 182), (X - 160, Y + 84), (X - 180, Y - 40), (X - 160, Y - 150), (X - 92, Y - 222)]
    s += shape(face, '#FFD0BE', 8)
    s += f'<path d="M{X - 168} {Y - 128}Q{X - 80} {Y - 214} {X} {Y - 150}Q{X + 80} {Y - 214} {X + 168} {Y - 128}Q{X + 150} {Y - 228} {X} {Y - 240}Q{X - 150} {Y - 228} {X - 168} {Y - 128}z" fill="{INK}"/>'
    s += along([(X - 150, Y - 160), (X - 84, Y - 194), (X, Y - 160), (X + 84, Y - 194), (X + 150, Y - 160)], 19, lambda x, y: dot(x, y, 4.6, CREAM))
    s += at(X, Y - 118, shape([(0, -30), (13, 0), (0, 26), (-13, 0)], RUST, 3) + dot(0, 2, 4, SUN))
    for q in (-1, 1):
        s += brush([(X + q * 30, Y - 74), (X + q * 62, Y - 98), (X + q * 110, Y - 100), (X + q * 156, Y - 66)], 13, INK, .2, .1)
        eye = [(X + q * 26, Y - 14), (X + q * 56, Y - 40), (X + q * 98, Y - 42), (X + q * 150, Y - 20), (X + q * 100, Y - 2), (X + q * 58, Y + 4)]
        s += shape(eye, CREAM, 5) + dot(X + q * 86, Y - 16, 16, INK) + dot(X + q * 86 - 5, Y - 20, 4) + f'<path d="M{X + q * 27} {Y - 14}Q{X + q * 60} {Y - 44} {X + q * 98} {Y - 42}Q{X + q * 130} {Y - 34} {X + q * 150} {Y - 20}Q{X + q * 90} {Y - 40} {X + q * 27} {Y - 14}z" fill="#F59AB8"/>'
        s += brush([(X + q * 24, Y - 14), (X + q * 60, Y - 42), (X + q * 104, Y - 44), (X + q * 168, Y - 24)], 11, INK, .3, .1)
        s += f'<circle cx="{X + q * 104}" cy="{Y + 74}" r="34" fill="{PINK}" opacity=".4"/>'
        s += along([(X + q * 128, Y - 104), (X + q * 156, Y - 58), (X + q * 164, Y + 20), (X + q * 146, Y + 84)], 23, lambda x, y: dot(x, y, 4, RUST))
        s += at(X + q * 186, Y + 14, ring(0, 0, 25, SUN, 6) + ring(0, 0, 10, PINK, 4) + shape([(-15, 30), (0, 24), (15, 30), (9, 74), (0, 88), (-9, 74)], OCHRE, 5) + dot(0, 48, 5, RUST) + dot(0, 66, 4, RUST))
    s += line([(X - 13, Y - 40), (X - 15, Y + 34), (X - 27, Y + 66), (X - 8, Y + 78), (X, Y + 74), (X + 8, Y + 78), (X + 27, Y + 66)], 5.5)
    s += ring(X - 31, Y + 74, 10, SUN, 3.4)
    s += shape([(X - 50, Y + 126), (X - 20, Y + 112), (X, Y + 119), (X + 20, Y + 112), (X + 50, Y + 126), (X + 22, Y + 147), (X, Y + 151), (X - 22, Y + 147)], '#D63A4A', 4.6) + line([(X - 48, Y + 126), (X, Y + 131), (X + 48, Y + 126)], 4)
    s += dot(X, Y + 186, 6, RUST) + ''.join(dot(X + q * d, Y + 186 - d * .24, 4, RUST) for q in (-1, 1) for d in (18, 34))
    save('mask', 760, 830, s, '20 -66 760 830')


# ---------------------------------------------------------------- people, drawn small and plain
def walker(cloth, step=1):
    """a pilgrim with a pole across the shoulder and a pot at each end; feet at 0,0, facing right, 210 tall"""
    s = ''
    for q in (-1, 1):
        s += line([(q * 88, -176), (q * 90, -128)], 2.6)
        s += at(q * 90, -104, shape([(-9, -24), (-20, -8), (-18, 14), (0, 22), (18, 14), (20, -8), (9, -24)], OCHRE, 4) + line([(-18, -2), (0, 4), (18, -2)], 3, CREAM))
        s += ''.join(poly([(q * (84 - i * 17), -183), (q * (76 - i * 17), -183), (q * (80 - i * 17), -166)], [PINK, SUN, CREAM][i % 3], 2) for i in range(2))
    a, b = 26 * step, -22 * step
    s += line([(0, -76), (a * .75, -40), (a, -2)], 15) + line([(0, -76), (b * .5, -38), (b, -4)], 15)
    s += line([(0, -76), (a * .75, -40), (a, -2)], 9, SKIN) + line([(0, -76), (b * .5, -38), (b, -4)], 9, SKIN)
    s += line([(a - 2, -2), (a + 12, -1)], 7) + line([(b - 2, -3), (b + 12, 0)], 7)
    s += shape([(-19, -152), (0, -158), (19, -152), (23, -104), (27, -50), (0, -44), (-27, -50), (-23, -104)], cloth, 5)
    s += line([(-22, -98), (0, -92), (22, -98)], 4) + line([(-10, -88), (-14, -54)], 2.4) + line([(8, -88), (10, -54)], 2.4)
    s += line([(14, -146), (36, -154), (44, -178)], 14) + line([(14, -146), (36, -154), (44, -178)], 8, SKIN)
    s += shape(oval(3, -181, 16, 19), SKIN, 5) + f'<path d="M-14 -186Q-10 -206 6 -204Q22 -200 19 -188Q4 -194 -14 -186z" fill="{INK}"/>' + line([(-13, -190), (3, -193), (19, -188)], 5, cloth) + dot(12, -182, 1.9, INK)
    return s + line([(-96, -174), (-44, -183), (0, -186), (44, -183), (96, -174)], 9) + line([(-96, -174), (-44, -183), (0, -186), (44, -183), (96, -174)], 4.4, OCHRE)


def walkers():
    for i, (c, st) in enumerate((('#F47B20', 1), ('#FF9F1C', -.8), ('#E85D1F', .55))):
        save(f'walker-{i + 1}', 224, 222, at(112, 212, walker(c, st)))


def temple():
    """a tall plain tower on a plinth, with flags on the lines"""
    s, X, Y = '', 300, 640
    s += poly([(40, Y), (56, Y - 44), (544, Y - 44), (560, Y)], CREAM, 6) + along([(76, Y - 22), (530, Y - 22)], 26, lambda x, y: dot(x, y, 5, RUST))
    L = [(-132, 0), (-130, -150), (-112, -260), (-78, -360), (-40, -432), (40, -432), (78, -360), (112, -260), (130, -150), (132, 0)]
    s += f'<path d="{curve([(X + x, Y - 44 + y) for x, y in L])}z" fill="#FFF1D6" stroke="{INK}" stroke-width="7"/>'
    for i, y in enumerate((-96, -170, -236, -296, -350, -396)):
        w = 131 - (abs(y) / 432) ** 2.2 * 92 - 4
        s += line([(X - w, Y - 44 + y), (X, Y - 34 + y), (X + w, Y - 44 + y)], 5)
        s += along([(X - w + 14, Y - 58 + y), (X + w - 14, Y - 58 + y)], 20, lambda a, b, i=i: dot(a, b, 4.4, [RUST, OCHRE, PINK][i % 3]))
    for x in (-66, 66):
        s += line([(X + x * 1.02, Y - 140), (X + x * .92, Y - 270), (X + x * .5, Y - 430)], 4)
    s += f'<path d="M{X - 40} {Y - 44}V{Y - 118}A40 40 0 0 1 {X + 40} {Y - 118}V{Y - 44}z" fill="{RUST}" stroke="{INK}" stroke-width="6"/><path d="M{X - 22} {Y - 44}V{Y - 114}A22 22 0 0 1 {X + 22} {Y - 114}V{Y - 44}z" fill="{SUN}" stroke="{INK}" stroke-width="4"/>'
    s += shape([(X - 50, Y - 474), (X - 62, Y - 492), (X - 40, Y - 512), (X, Y - 518), (X + 40, Y - 512), (X + 62, Y - 492), (X + 50, Y - 474)], OCHRE, 6)
    s += shape([(X - 18, Y - 516), (X - 24, Y - 536), (X, Y - 562), (X + 24, Y - 536), (X + 18, Y - 516)], SUN, 5) + line([(X, Y - 562), (X, Y - 610)], 6) + line([(X - 18, Y - 606), (X - 14, Y - 588), (X, Y - 584), (X + 14, Y - 588), (X + 18, Y - 606)], 5)
    for q in (-1, 1):
        r = bez((X, Y - 590), (X + q * 90, Y - 470), (X + q * 190, Y - 300), (X + q * 268, Y - 50))
        s += line(r[::3] + [r[-1]], 3.4)
        for i in range(2, 15, 2):
            x, y = r[i]
            s += poly([(x - 9, y - 3), (x + 9, y + 3), (x - 1, y + 25)], [RUST, SUN, PINK, LEAF][i // 2 % 4], 3)
    save('temple', 600, 650, s)


def dancer(sari, edge, bend):
    """seen from behind, arms linked with the next in line; feet at 0,0"""
    s = shape([(-24, -150), (0, -158), (24, -150), (22, -104), (40, -20), (0, -10), (-40, -20), (-22, -104)], sari, 5)
    s += line([(-39, -26), (0, -16), (39, -26)], 8, edge) + line([(-37, -40), (0, -30), (37, -40)], 2.8, edge)
    s += line([(20, -146), (0, -118), (-22, -98)], 8, edge) + line([(-22, -100), (0, -94), (22, -100)], 4)
    s += line([(-10, -88), (-16, -44)], 2.2) + line([(8, -88), (12, -44)], 2.2)
    s += line([(-13, -12), (-13 + bend, 0)], 11) + line([(15, -12), (15 + bend, -2)], 11) + line([(-13, -12), (-13 + bend, 0)], 5, SKIN) + line([(15, -12), (15 + bend, -2)], 5, SKIN)
    s += shape(oval(0, -178, 18, 20), INK, 4) + ring(-13, -186, 11, INK, 2) + at(-17, -192, paper_flower(12, SUN, RUST))
    return s


def dancers():
    """a line of six that repeats every 480"""
    W, s, k = 480, '', 6
    for i in range(-1, k + 1):
        x, y = (i + .5) * W / k, 204 + 5 * math.sin((i + .5) / k * T)
        for a, b, w, c in ((0, 0, 14, INK), (0, 0, 8, SKIN)):
            s += line([(x - 2, y - 142), (x + 40, y - 120), (x + 82, y - 140)], w, c)
    for i in range(k):
        x, y = (i + .5) * W / k, 204 + 5 * math.sin((i + .5) / k * T)
        s += at(x, y, dancer(CREAM, RUST if i % 2 else '#D6293E', 7), 2.5 * math.sin((i + .5) / k * T))
    save('dancers', W, 234, s, '0 -12 480 234')


def mandar():
    """the long clay drum, on its strap"""
    s = brush(bez((70, 120), (150, -30), (430, -30), (510, 120)), 10, RUST, .8, .8)
    s += shape([(74, 112), (170, 92), (290, 84), (410, 92), (506, 112), (506, 226), (410, 256), (290, 266), (170, 256), (74, 226)], RUST, 7)
    for i in range(11):
        x = 92 + i * 36
        a, b = (100, 238) if i % 2 else (238, 100)
        s += line([(x, a), (x + 36, b)], 4.4, CREAM)
    for x, c in ((74, 1), (506, -1)):
        s += f'<ellipse cx="{x}" cy="169" rx="24" ry="60" fill="{CREAM}" stroke="{INK}" stroke-width="7"/><ellipse cx="{x}" cy="169" rx="11" ry="28" fill="{INK}"/>'
    save('mandar', 580, 316, s, '0 -30 580 316')


# ---------------------------------------------------------------- Karam: the seedlings and the branch
def basket():
    s = shape([(-150, -92), (-140, -40), (-104, 4), (0, 16), (104, 4), (140, -40), (150, -92)], OCHRE, 7)
    for j in range(4):
        y = -72 + j * 22
        for i in range(13 - j):
            x = -132 + j * 9 + i * 22
            s += line([(x, y + (6 if (i + j) % 2 else -4)), (x + 15, y + (-4 if (i + j) % 2 else 6))], 5, RUST)
    s += f'<ellipse cx="0" cy="-94" rx="154" ry="24" fill="{SKIN}" stroke="{INK}" stroke-width="7"/>'
    return s + along([(-130, -96), (130, -96)], 21, lambda x, y: dot(x, y + (4 if int(x) % 2 else -3), 3.4, SUN))


def sprouts():
    """young shoots, pale yellow at the foot because they are raised in the shade; roots at the bottom edge"""
    rnd, s = random.Random(9), ''
    for i in range(30):
        x = 22 + i * 256 / 29
        h, lean = rnd.uniform(130, 200), rnd.uniform(-16, 16) + (x - 150) * .16
        p = [(x, 218), (x + lean * .3, 218 - h * .5), (x + lean, 218 - h)]
        s += line(p, 10) + line(p, 5.4, ['#F2E36B', '#D9E26A', '#B9D957'][i % 3])
        for q in (-1, 1):
            s += at(p[-1][0], p[-1][1] + 4, shape([(0, 0), (16, -8), (36, -5), (20, 5)], ['#CBE36B', '#A9D257'][i % 2], 3), -90 + q * rnd.uniform(18, 46))
    save('sprouts', 344, 262, s, '-22 -42 344 262')


def karam_branch():
    s = brush([(300, 700), (304, 540), (292, 380), (300, 220), (296, 90)], 26, RUST, 1, .3)
    tw = [bez((300, 520), (230, 470), (160, 440), (96, 400)), bez((296, 430), (370, 380), (440, 360), (508, 330)), bez((294, 330), (220, 290), (170, 240), (128, 176)), bez((299, 240), (360, 200), (420, 160), (452, 104))]
    for t in tw:
        s += brush(t, 13, RUST, .8, .3)
    for t, b in zip(tw, (205, -22, 232, -50)):
        for i, q in ((6, 1), (9, -1), (12, 1), (14, -1)):
            s += at(*t[i], leaf(104, 78, [LEAF, '#8CC152', DEEP][i % 3], 4), b + q * 58)
        s += at(*t[-1], leaf(116, 86, '#8CC152', 5), b)
    for a in (-128, -52, -90):
        s += at(296, 92, leaf(118, 86, LEAF if a != -90 else '#8CC152', 5), a)
    for x, y in ((150, 356), (92, 452), (420, 300), (520, 392), (200, 220), (112, 262), (392, 92), (474, 214), (244, 470), (350, 306), (240, 150)):
        s += ring(x, y, 21, SUN, 4.4) + ''.join(dot(x + 13 * math.cos(i * T / 8), y + 13 * math.sin(i * T / 8), 2.6, RUST) for i in range(8)) + dot(x, y, 3, RUST)
    save('karam-branch', 680, 756, s, '-40 -56 680 756')


# ---------------------------------------------------------------- Sohrai: cattle washed, oiled and garlanded; a lamp
def cow(hide, mark, calf=False):
    """walking left; feet at y 0"""
    s = ''
    for x, k in ((-92, -10), (118, 10)):                      # far legs
        s += shape([(x, -112), (x + 30, -112), (x + 20 + k, -56), (x + 22 + k, -4), (x + 2 + k, -4), (x + 2 + k, -56)], mark, 5)
    s += brush(bez((168, -196), (222, -190), (214, -110), (204, -66)), 11, INK, .8, .5) + shape([(196, -72), (212, -72), (220, -34), (204, -22), (190, -36)], INK, 3)
    body = [(-128, -210), (-90, -226), (-64, -262), (-32, -228), (40, -214), (120, -218), (170, -200), (182, -150), (164, -104), (90, -88), (0, -84), (-86, -92), (-126, -120), (-140, -160)]
    s += shape(body, hide, 7)
    for i in range(5):                                         # ribs of hatching, the old Sohrai way of filling a flank
        x = 26 + i * 25
        s += line([(x, -200), (x + 9, -152), (x, -104)], 4.4, mark)
        s += along([(x + 12, -192), (x + 21, -152), (x + 13, -110)], 15, lambda a, b: dot(a, b, 2.9, mark))
    for x, k in ((-122, 8), (138, -14)):                      # near legs
        s += shape([(x - 4, -124), (x + 34, -124), (x + 25 + k, -58), (x + 26 + k, -2), (x + 2 + k, -2), (x + 3 + k, -58)], hide, 6) + line([(x + 4 + k, -14), (x + 24 + k, -14)], 9)
    head = [(-142, -224), (-176, -238), (-202, -218), (-226, -168), (-238, -140), (-222, -124), (-196, -130), (-166, -158), (-134, -172)]
    s += shape([(-140, -232), (-112, -214), (-104, -150), (-122, -108), (-152, -142), (-156, -196)], hide, 6)
    s += shape(head, hide, 7)
    s += brush(bez((-172, -234), (-206, -262), (-210, -306), (-176, -330)), 17, INK, .9, .1) + brush(bez((-156, -234), (-142, -270), (-118, -296), (-120, -334)), 17, INK, .9, .1)
    for x, y in ((-201, -292), (-128, -300)):
        s += dot(x, y, 6.5, '#E23B2E')
    s += shape([(-146, -222), (-120, -238), (-98, -226), (-122, -212)], mark, 5)
    s += ring(-186, -194, 9, CREAM, 4) + dot(-187, -193, 4, INK) + line([(-226, -140), (-214, -138)], 4) + dot(-170, -218, 8, '#E23B2E')
    for i in range(9):                                         # the garland
        t = i / 8
        x, y = -152 + 62 * math.sin(t * 1.9) - 10, -206 + 116 * t - 4
        x = (1 - t) ** 2 * -152 + 2 * t * (1 - t) * -70 + t * t * -128
        s += ring(x, -214 + 112 * t, 11, [SUN, '#F47B20', PINK][i % 3], 3.4)
    for x, y in ((-60, -190), (-20, -160), (-62, -128)):       # rounds stamped on the hide
        s += ring(x, y, 17, mark, 3) + dot(x, y, 8, OCHRE if hide != OCHRE else CREAM)
    s += line([(-216, -150), (-196, -146), (-182, -164)], 3.4, RUST)
    return s


def cows():
    save('cow-1', 500, 350, at(258, 344, cow(CREAM, RUST)))
    save('cow-2', 500, 350, at(258, 344, cow(OCHRE, CREAM)))
    save('cow-3', 500, 350, at(258, 344, cow('#D96B4A', CREAM)))


def lamp():
    s = shape([(-66, -40), (-50, -6), (-18, 8), (18, 8), (50, -6), (66, -40), (30, -34), (0, -32), (-30, -34)], RUST, 6)
    s += f'<ellipse cx="0" cy="-40" rx="66" ry="13" fill="{OCHRE}" stroke="{INK}" stroke-width="6"/>' + along([(-40, -14), (40, -14)], 16, lambda x, y: dot(x, y, 3.6))
    save('lamp', 150, 70, at(75, 56, s))
    f = shape([(0, 0), (-17, -18), (-13, -44), (0, -76), (13, -44), (17, -18)], '#FF9F1C', 5) + shape([(0, -4), (-8, -18), (0, -42), (8, -18)], '#FFE58A', 0, 'none')
    save('flame', 50, 90, at(25, 84, f))


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    sal_branch()
    save('sal-flower', 84, 84, at(42, 42, sal_flower(35)))
    pots()
    choudal()
    water('water-1', '#BFE9F2', '#5DB9D3', 1)
    water('water-2', '#8FD6E6', '#2F9CBE', 2)
    mask()
    walkers()
    temple()
    dancers()
    mandar()
    save('basket', 372, 156, at(186, 130, basket()))
    sprouts()
    karam_branch()
    cows()
    lamp()
