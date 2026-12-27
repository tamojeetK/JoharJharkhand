#!/usr/bin/env python3
"""Draws the pictures for food.html into img/food/, all of them seen from straight above. Run it from the project folder: python3 tools/food-art.py
It borrows its brushes and colours from festival-art.py. Every shape is worked out here; nothing is traced."""
import importlib.util
import math
import os
import random
import re

spec = importlib.util.spec_from_file_location('festival_art', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'festival-art.py'))
A = importlib.util.module_from_spec(spec)
spec.loader.exec_module(A)
A.OUT = 'img/food/'
INK, CREAM, OCHRE, RUST, LEAF, DEEP = A.INK, A.CREAM, A.OCHRE, A.RUST, A.LEAF, A.DEEP
shape, line, brush, dot, ring, at, oval, save, n = A.shape, A.line, A.brush, A.dot, A.ring, A.at, A.oval, A.save, A.n
T = math.tau


def P(r, a):
    return r * math.cos(a), r * math.sin(a)


def blob(r, k, rough, rnd, sx=1.0, sy=1.0):
    """a round thing made by hand: never quite a circle"""
    return [(x * sx, y * sy) for x, y in (P(r * (1 + rnd.uniform(-rough, rough)), i / k * T) for i in range(k))]


def sprinkle(k, r, rnd, gap):
    """k points inside a circle, none closer than gap"""
    out = []
    for _ in range(k * 60):
        x, y = P(r * math.sqrt(rnd.random()), rnd.random() * T)
        if all(math.hypot(x - u, y - v) > gap for u, v in out):
            out.append((x, y))
        if len(out) == k:
            break
    return out


# ---------------------------------------------------------------- the plate: nine sal leaves and a round one, pinned with bamboo
def sal_leaf(L, W, fill):
    """a sal leaf is broad near the stalk and comes to a short point. It lies along +x"""
    top = [(0, 0), (L * .07, -W * .36), (L * .26, -W * .5), (L * .52, -W * .47), (L * .78, -W * .29), (L * .93, -W * .1), (L, 0)]
    s = shape(top + [(x, -y) for x, y in top[1:-1]][::-1], fill, 6)
    edge = [(0, 0), (.07, .36), (.26, .5), (.52, .47), (.78, .29), (.93, .1), (1, 0)]

    def half(t):                                            # how wide the leaf is at t of its length
        for (a, u), (b, v) in zip(edge, edge[1:]):
            if t <= b:
                return u + (v - u) * (t - a) / (b - a)
        return 0
    for i in range(8):
        x = .06 + .095 * i
        h = W * half(x + .12) * .84
        for q in (-1, 1):
            s += line([(L * x, 0), (L * (x + .055), q * h * .55), (L * (x + .12), q * h)], 2.6, DEEP)
    return s + brush([(0, 0), (L * .5, 0), (L * .97, 0)], 8, DEEP, 1, .2)


def plate():
    save('leaf-1', 420, 300, at(6, 150, sal_leaf(406, 286, '#7DB955')))
    save('leaf-2', 420, 300, at(6, 150, sal_leaf(406, 286, '#93C763')))
    rnd = random.Random(7)
    s = f'<clipPath id="c"><path d="{A.curve(blob(318, 40, .008, rnd), True)}"/></clipPath><g clip-path="url(#c)"><circle r="330" fill="#7DB955"/>'
    for i in range(7):                                      # leaves laid one over the next, points outward
        s += at(0, 0, sal_leaf(400, 330, ['#86BE5B', '#93C763', '#7DB955'][i % 3]), i / 7 * 360 + 12)
    s += at(-150, 0, sal_leaf(330, 250, '#8DC45F'), 0) + '</g>'
    s += f'<circle r="319" fill="none" stroke="{INK}" stroke-width="7"/>'
    for i in range(27):                                     # bamboo pins, one stitch each
        a = i / 27 * T
        x, y = P(290, a)
        s += at(x, y, f'<path d="M-17 0H17" stroke="{INK}" stroke-width="11"/><path d="M-17 0H17" stroke="#F6E3A8" stroke-width="5.4"/>', math.degrees(a) + 90 + rnd.uniform(-14, 14))
    save('round', 660, 660, at(330, 330, s))


def cup(r, body, fill='#7DB955'):
    """a dona: a leaf folded into a cup, looked at from above, with whatever is in it"""
    p = []
    for i in range(24):
        a = i / 24 * T
        p.append(P(r * (1 + .07 * math.cos(4 * a)), a))
    s = shape(p, fill, 6)
    for i in range(20):
        a = i / 20 * T + .1
        s += line([P(r * .8, a), P(r * .97, a + .06)], 2.6, DEEP)
    for i in range(4):
        a = i / 4 * T
        x, y = P(r * .93, a)
        s += at(x, y, f'<path d="M-14 0H14" stroke="{INK}" stroke-width="10"/><path d="M-14 0H14" stroke="#F6E3A8" stroke-width="4.8"/>', math.degrees(a) + 90)
    return s + f'<circle r="{n(r * .77)}" fill="{INK}"/>' + body


# ---------------------------------------------------------------- what goes on it
def rice():
    rnd = random.Random(3)
    s = shape(blob(126, 34, .035, rnd, 1.1, .94), '#FFFDF6', 6)
    for x, y in sprinkle(72, 112, rnd, 17):
        a = rnd.uniform(0, 180)
        s += at(x * 1.1, y * .93, f'<path d="M-6 0Q0 -3.4 6 0" fill="none" stroke="{INK}" stroke-width="2" opacity=".62"/>', a)
    save('rice', 310, 270, at(155, 135, s))


def dhuska():
    rnd = random.Random(12)

    def one(r, fill):
        s = shape(blob(r, 26, .02, rnd), fill, 6) + f'<path d="{A.curve(blob(r * .8, 20, .03, rnd), True)}" fill="#FFC94A" opacity=".75"/>'
        for x, y in sprinkle(15, r * .82, rnd, r * .24):
            s += ring(x, y, rnd.uniform(3, 7.5), '#C8741C', 0) if rnd.random() < .55 else line([(x - 7, y + 2), (x, y - 3), (x + 8, y + 1)], 2.8, '#9A5212')
        for x, y in sprinkle(4, r * .6, rnd, r * .4):
            s += at(x, y, shape([(-9, 0), (0, -4), (9, 0), (0, 4)], LEAF, 2.4), rnd.uniform(0, 180))
        return s
    save('dhuska', 370, 310, at(118, 200, one(100, '#E99A22')) + at(250, 196, one(104, '#F0A62C')) + at(184, 110, one(100, '#EBA028')))


def ghugni():
    rnd = random.Random(5)
    s = f'<circle r="76" fill="#8A3B1C"/>'
    for x, y in sprinkle(24, 66, rnd, 22):
        s += at(x, y, shape([(-11, 1), (-7, -9), (3, -11), (11, -3), (9, 8), (-3, 10)], rnd.choice(['#5C3420', '#6E4128', '#7D4A2C']), 3) + line([(-4, -4), (2, -6)], 2.2, '#D9A877'), rnd.uniform(0, 360))
    for x, y in sprinkle(7, 56, rnd, 26):
        s += at(x, y, shape([(-10, 0), (0, -6), (10, 0), (0, 6)], LEAF, 2.4), rnd.uniform(0, 180))
    save('ghugni', 220, 220, at(110, 110, cup(100, s)))


def rugda():
    rnd = random.Random(21)
    s = f'<circle r="88" fill="#C2571F"/>'
    for i, (x, y) in enumerate(sprinkle(15, 72, rnd, 31)):
        r = rnd.uniform(15, 20)
        b = shape(blob(r, 9, .06, rnd), '#F2E6D0', 4)
        if i % 3 == 0:                                      # cut in half: dark spores in a pale coat
            b += shape(blob(r * .6, 8, .08, rnd), '#54362A', 2.6)
        else:
            b += ''.join(dot(u, v, 1.7, '#8A6A4E') for u, v in sprinkle(6, r * .7, rnd, 6)) + line([(-r * .5, -r * .35), (-r * .1, -r * .6)], 2.4, '#FFFFFF')
        s += at(x, y, b)
    for x, y in sprinkle(8, 70, rnd, 30):
        s += at(x, y, shape([(-9, 0), (0, -5), (9, 0), (0, 5)], LEAF, 2.4), rnd.uniform(0, 180))
    save('rugda', 260, 260, at(130, 130, cup(116, s, '#93C763')))


def koinar(r, fill):
    """a koinar leaf has two lobes, like a cloven hoof"""
    p = [(0, r * .75), (-r * .62, r * .5), (-r * .86, -r * .1), (-r * .56, -r * .74), (-r * .2, -r * .72), (0, -r * .3), (r * .2, -r * .72), (r * .56, -r * .74), (r * .86, -r * .1), (r * .62, r * .5)]
    s = shape(p, fill, 4)
    for q in (-1, 1):
        s += line([(0, r * .7), (q * r * .3, 0), (q * r * .4, -r * .58)], 2.4) + line([(0, r * .7), (q * r * .56, r * .2), (q * r * .72, -r * .1)], 2.2)
    return s + line([(0, r * 1.05), (0, -r * .28)], 3)


def beng(r, fill):
    """beng, a round leaf notched at the stalk"""
    p = [(0, r * .28)] + [P(r, a) for a in (math.radians(d) for d in range(118, 423, 28))]
    s = shape(p, fill, 4)
    for d in range(140, 421, 40):
        x, y = P(r * .78, math.radians(d))
        s += line([(0, r * .24), (x * .6, y * .55), (x, y)], 2.2)
    return s + line([(0, r * .28), (r * .1, r * 1.3)], 3.4)


def saag():
    rnd = random.Random(9)
    G = ['#3F8F3F', '#5BAA45', '#2F7A3B', '#A7D05A', '#7A9E2E']
    s = shape(blob(118, 14, .07, rnd, 1.14, .9), '#2F7A3B', 6)
    for i, (x, y) in enumerate(sprinkle(24, 118, rnd, 33)):
        f = rnd.choice(G)
        s += at(x * 1.06, y * .86, koinar(rnd.uniform(28, 35), f) if i % 2 else beng(rnd.uniform(22, 28), f), rnd.uniform(0, 360))
    for x, y in ((-40, -26), (46, 18), (4, 56)):             # a dried red chilli or two
        s += at(x, y, shape([(-24, -3), (-6, -8), (16, -5), (28, 5), (12, 5), (-8, 4), (-24, 4)], '#C8321E', 3.4) + line([(-24, 0), (-33, -5)], 4, DEEP), rnd.uniform(0, 360))
    save('saag', 330, 280, at(165, 140, s))


def roti():
    rnd = random.Random(31)

    def one(r, fill, light):
        s = shape(blob(r, 22, .02, rnd), fill, 6) + f'<path d="{A.curve(blob(r * .86, 18, .02, rnd), True)}" fill="{light}"/>'
        for x, y in sprinkle(20, r * .84, rnd, r * .23):
            s += at(x, y, f'<path d="{A.curve(blob(rnd.uniform(4, 11), 7, .2, rnd), True)}" fill="#4A241A"/>')
        for x, y in sprinkle(26, r * .84, rnd, r * .17):
            s += dot(x, y, 2, '#4A241A')
        return s
    full = one(136, '#8C4B38', '#A4604A')
    fold = f'<g><path d="M-128 0A128 128 0 0 1 128 0Q0 16 -128 0z" fill="#B06B52" stroke="{INK}" stroke-width="6"/>' + ''.join(f'<path d="{A.curve([(x + u, y + v) for u, v in blob(rnd.uniform(4, 9), 7, .2, rnd)], True)}" fill="#4A241A"/>' for x, y in ((-84, -34), (-50, -72), (-20, -34), (8, -96), (40, -48), (74, -70), (92, -24), (-6, -66))) + line([(-112, -8), (0, 5), (112, -8)], 2.6, '#6E3527') + '</g>'
    save('roti', 300, 330, at(150, 186, full) + at(150, 138, fold, -14))


def ant(size=1.0):
    """a weaver ant seen from above, walking to +x"""
    c = '#B3341D'
    s = ''
    for q in (-1, 1):
        for x0, x1, x2, y1, y2 in ((4, 16, 27, 15, 21), (-1, -2, -5, 19, 28), (-6, -18, -30, 15, 22)):
            s += f'<path d="M{x0} 0L{x1} {q * y1}L{x2} {q * y2}" fill="none" stroke="{INK}" stroke-width="2.8"/>'
        s += f'<path d="M21 {q * 3}L31 {q * 11}L43 {q * 9}" fill="none" stroke="{INK}" stroke-width="2.4"/>'
    s += f'<ellipse cx="-19" rx="12.5" ry="9" fill="{c}" stroke="{INK}" stroke-width="3"/><ellipse rx="9.5" ry="5.4" fill="#D2502E" stroke="{INK}" stroke-width="3"/><circle cx="17" r="7.8" fill="{c}" stroke="{INK}" stroke-width="3"/>'
    s += dot(20, -4, 1.8, INK) + dot(20, 4, 1.8, INK) + line([(-23, -5), (-23, 5)], 2, INK)
    return s if size == 1 else at(0, 0, s, 0, size)


def demta():
    rnd = random.Random(17)
    s = at(-112, 8, sal_leaf(236, 158, '#93C763'), -4)
    s += shape(blob(58, 13, .09, rnd, 1.12, .92), '#B8391B', 5)
    for x, y in sprinkle(20, 50, rnd, 15):
        k = rnd.random()
        s += dot(x * 1.08, y * .88, rnd.uniform(3, 5), '#FFF1D2') if k < .4 else dot(x * 1.08, y * .88, rnd.uniform(2.4, 4.4), '#6E1D0E') if k < .75 else at(x, y, shape([(-8, 0), (0, -4), (8, 0), (0, 4)], LEAF, 2), rnd.uniform(0, 180))
    s += at(62, -34, ant(.62), 150)
    save('demta', 250, 190, at(124, 92, s))
    save('ant', 92, 72, at(44, 36, ant()))


def handia():
    s = '<circle r="90" fill="#F7F1DE"/>' + line([(-52, -28), (-20, -46), (22, -44)], 6, '#FFFFFF') + line([(-34, 40), (6, 52), (46, 34)], 4, '#DCCFA6')
    rnd = random.Random(2)
    s += ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(rnd.uniform(3, 7))}" fill="#FFFFFF" stroke="#CDBE92" stroke-width="2.4"/>' for x, y in sprinkle(11, 70, rnd, 22))
    save('handia', 270, 270, at(135, 135, cup(118, s, '#7DB955')))
    save('drop', 40, 54, at(20, 32, shape([(0, -26), (-9, -6), (-13, 7), (0, 18), (13, 7), (9, -6)], '#FFFBEA', 4)))


def pitha():
    rnd = random.Random(44)

    def one(r, fill, light):
        s = shape(blob(r, 16, .03, rnd), fill, 5.4) + f'<path d="{A.curve(blob(r * .74, 14, .05, rnd), True)}" fill="{light}"/>'
        for x, y in sprinkle(16, r * .78, rnd, r * .26):
            s += at(x, y, shape([(-5.4, 0), (0, -3.2), (6, 0), (0, 3.2)], '#FFF4D6', 2.2), rnd.uniform(0, 180))
        return s
    save('pitha', 300, 250, at(82, 160, one(66, '#A8551C', '#C06A26')) + at(216, 164, one(68, '#B2601F', '#CC772C')) + at(148, 82, one(68, '#9E4C18', '#B96322')))


def peda():
    def one(r):
        s = shape([P(r * (1 + .035 * (i % 2)), i / 28 * T) for i in range(28)], '#F3D9A4', 5) + ring(0, 0, r * .7, '#FBE8C0', 2.6)
        s += ''.join(line([P(r * .16, a), P(r * .54, a)], 3.4, '#B5803A') for a in (i / 8 * T for i in range(8)))
        return s + ring(0, 0, r * .17, '#7DB955', 3)
    save('peda', 270, 240, at(74, 160, one(58)) + at(196, 162, one(58)) + at(136, 66, one(58)))


# ---------------------------------------------------------------- smaller things for the list at the end
def small():
    s = ''
    for i in range(3):                                      # palash: three petals like a beak, on a dark cup
        s += at(74 + i * 40, 122 - (i % 2) * 34, shape([(0, 0), (-20, -22), (-14, -56), (14, -78), (12, -48), (22, -22)], '#F2602A', 5) + line([(0, -8), (-2, -40), (10, -70)], 3) + shape([(-13, 2), (-12, -12), (0, -16), (13, -12), (12, 2), (0, 9)], '#4A2A1C', 4), (i - 1) * 22)
    save('palash', 230, 160, s)
    s = ''
    for x, y, a in ((60, 96, -8), (150, 104, 10), (106, 52, -3)):    # dal pitha: a folded half moon with a pinched edge
        b = f'<path d="M-50 12A50 44 0 0 1 50 12Q0 30 -50 12z" fill="#FFF6E2" stroke="{INK}" stroke-width="5"/>' + ''.join(line([P(40, math.radians(d)), P(29, math.radians(d + 5))], 3) for d in range(196, 345, 16)) + line([(-24, 6), (0, 10), (24, 6)], 3, OCHRE)
        s += at(x, y, b, a)
    save('dal-pitha', 230, 160, s)
    rnd = random.Random(8)
    s = '<circle r="58" fill="#FFF9EC"/>'
    for x, y in sprinkle(30, 52, rnd, 13):
        s += at(x, y, shape([(-8, 0), (-3, -5), (6, -4), (8, 2), (0, 5)], '#FFFFFF', 2), rnd.uniform(0, 180))
    for x, y in sprinkle(9, 40, rnd, 18):
        s += ring(x, y, 7, '#6E4128', 2.6)
    save('muri', 230, 160, at(115, 80, cup(76, s), 0, .94))
    s = ''
    for x, y, a in ((58, 84, -18), (116, 56, 8), (170, 92, 26)):   # sanai: yellow pea flowers
        s += at(x, y, shape([(0, 24), (-34, 6), (-30, -26), (0, -34), (30, -26), (34, 6)], '#FFD02E', 5) + shape([(0, 30), (-15, 12), (-9, -6), (9, -6), (15, 12)], '#F2A81D', 4) + line([(0, -30), (0, -8)], 3) + line([(-16, -24), (-8, -6)], 2.2) + line([(16, -24), (8, -6)], 2.2) + brush([(0, 30), (2, 48)], 6, DEEP, 1, .6), a)
    save('sanai', 230, 160, s)
    s = ''
    for x, y in ((52, 104), (126, 112), (88, 50)):          # litti: a ball with a cracked, browned crust
        s += at(x, y, shape(blob(40, 14, .03, rnd), '#D9A45C', 5) + line([(-22, -6), (-6, 2), (4, -8), (20, 2)], 3.6, '#7A4418') + line([(-6, 2), (-4, 18)], 3, '#7A4418') + ''.join(f'<circle cx="{n(u)}" cy="{n(v)}" r="4.6" fill="#8E5320"/>' for u, v in sprinkle(5, 28, rnd, 14)))
    s += at(188, 78, shape(blob(33, 12, .07, rnd), '#8C5A3A', 5) + ''.join(dot(u, v, 3, c) for (u, v), c in zip(sprinkle(9, 26, rnd, 10), [LEAF, '#C8321E', CREAM] * 3)))
    save('litti', 230, 160, s)
    s = ''
    for x, y, a in ((50, 84, -16), (112, 102, 8), (108, 40, 4), (174, 72, 22)):   # mahua: a pale, fleshy bell in a brown cap
        s += at(x, y, shape([(-18, -2), (-29, 18), (-20, 40), (0, 46), (20, 40), (29, 18), (18, -2)], '#FBF0A8', 5) + shape([(-19, 0), (-14, -9), (0, -14), (14, -9), (19, 0), (9, 4), (0, 1), (-9, 4)], '#8A4A26', 4.4) + at(0, 27, shape([P(9 if i % 2 else 5, i / 12 * T) for i in range(12)], '#E9C74A', 2.6)) + brush([(0, -14), (4, -34)], 6, '#8A4A26', 1, .7), a)
    save('mahua', 230, 160, s)


def thali():
    """the full plate, put together from the drawings above where food.html puts them"""
    spots = re.findall(r'--x:([\d.]+)%;--y:([\d.]+)%;--s:([\d.]+);--m:-[\d.]+"><img class="it" data-for="(\w+)" src="img/food/([\w-]+)\.svg" alt="" width="(\d+)" height="(\d+)"', open('food.html', encoding='utf8').read())

    def inside(name):
        return re.search(r'>(.*)</svg>', open(A.OUT + name + '.svg', encoding='utf8').read(), re.S)[1]
    s = ''.join(f'<g id="l{i}">{inside(f"leaf-{i}")}</g>' for i in (1, 2))
    s = f'<defs>{s}</defs>' + ''.join(at(500, 500, f'<use href="#l{1 + i % 2}" y="-150"/>', i * 40 + 9, 1.19) for i in range(9)) + at(80, 80, inside('round'), 0, 1.2727)
    for x, y, z, whose, name, w, h in spots:
        if whose != 'handia':
            k = float(z) * 1000 / int(w)
            s += at(float(x) * 10 - int(w) * k / 2, float(y) * 10 - int(h) * k / 2, inside(name), 0, round(k, 3))
    save('thali', 1000, 1000, s)


if __name__ == '__main__':
    os.makedirs(A.OUT, exist_ok=True)
    plate()
    rice()
    dhuska()
    ghugni()
    rugda()
    saag()
    roti()
    demta()
    handia()
    pitha()
    peda()
    small()
    thali()
