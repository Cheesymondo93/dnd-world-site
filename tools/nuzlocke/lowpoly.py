"""Makes the low-poly pictures on the Nuzlocke games page: assets/nuzlocke/art/<game id>.webp.
Each is a slice of the Pokémon on that game's box, rebuilt from flat triangles. Needs numpy, scipy, opencv-python-headless and Pillow, and a folder of
PokeAPI/sprites official-artwork files named by id (sprites/pokemon/other/official-artwork/<id>.png).
Usage: python3 lowpoly.py <artwork folder> [game id ...]"""
import os, sys
import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import Delaunay

W, H = 720, 480  # size of a picture; drawn at twice that, then shrunk for clean edges
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/nuzlocke/art')
# game id: (artwork id, slice centre x, y, slice width, mirrored, face in the slice: x, y, radius). Left halves look right and right halves look left, towards the split.
ART = {
    'red': (6, .50, .34, .95, 1, (.48, .27, .11)), 'blue': (9, .53, .30, .88, 1, (.52, .17, .14)), 'yellow': (25, .47, .36, .92, 0, (.27, .53, .2)),
    'gold': (250, .50, .36, 1.0, 0, (.63, .5, .1)), 'silver': (249, .47, .42, .92, 0, (.3, .42, .1)), 'crystal': (245, .43, .33, .88, 0, (.14, .66, .12)),
    'ruby': (383, .60, .42, .82, 0, (.78, .35, .15)), 'sapphire': (382, .42, .50, .85, 0, (.3, .55, .15)),
    'firered': (6, .47, .24, .62, 1, (.54, .36, .19)), 'leafgreen': (3, .50, .50, .92, 0, (.49, .7, .25)), 'emerald': (384, .38, .36, .78, 0, (.25, .5, .18)),
    'diamond': (483, .62, .34, .85, 0, (.75, .43, .12)), 'pearl': (484, .42, .32, .88, 0, (.15, .2, .14)), 'platinum': (10007, .40, .40, .85, 0, (.12, .5, .16)),
    'heartgold': (250, .58, .36, .62, 0, (.6, .5, .14)), 'soulsilver': (249, .37, .40, .60, 0, (.33, .4, .13)),
    'black': (643, .62, .30, .82, 0, (.75, .33, .1)), 'white': (644, .50, .30, .82, 0, (.32, .4, .1)),
    'black-2': (10022, .68, .38, .72, 0, (.77, .55, .1)), 'white-2': (10023, .38, .36, .76, 0, (.18, .4, .12)),
    'x': (716, .50, .28, .88, 0, (.55, .55, .1)), 'y': (717, .55, .38, .88, 0, (.52, .45, .12)),
    'omega-ruby': (10078, .70, .42, .70, 0, (.85, .22, .12)), 'alpha-sapphire': (10077, .45, .46, .86, 0, (.28, .7, .15)),
    'sun': (791, .66, .30, .74, 0, (.53, .45, .15)), 'moon': (792, .50, .40, .95, 0, (.6, .5, .12)),
    'ultra-sun': (10155, .36, .36, .78, 1, (.9, .5, .15)), 'ultra-moon': (10156, .50, .44, .95, 0, (.4, .45, .12)),
    'lets-go-pikachu': (25, .36, .36, .66, 1, (.68, .55, .26)), 'lets-go-eevee': (133, .38, .34, .80, 0, (.47, .73, .23)),
    'sword': (10188, .66, .40, .78, 0, (.68, .6, .15)), 'shield': (10189, .42, .38, .84, 0, (.25, .5, .18)),
    'brilliant-diamond': (483, .74, .27, .52, 0, (.7, .5, .18)), 'shining-pearl': (484, .28, .24, .58, 0, (.2, .35, .17)),
    'legends-arceus': (493, .40, .28, .76, 0, (.4, .45, .13)), 'scarlet': (1007, .62, .33, .70, 0, (.67, .45, .14)), 'violet': (1008, .42, .32, .72, 0, (.68, .35, .13)), 'legends-za': (718, .42, .36, .86, 0, (.17, .7, .13)),
}


def low_poly(src, seed, face, points=1050):
    """The outline is traced and straightened, so edges are clean. Inside it, triangles are smallest where there's detail, above all in the face,
    and each takes the middle colour underneath it, after the ink lines have been closed up."""
    rng = np.random.default_rng(seed)
    px = np.asarray(src); solid = (px[..., 3] > 128).astype(np.uint8)
    solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    skin = cv2.erode(solid, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))  # inside the outer ink line
    skin = skin if skin.sum() > solid.sum() * .3 else solid
    # carry the inside colours outwards, so nothing from the outer line or the empty background gets in
    _, near = cv2.distanceTransformWithLabels(1 - skin, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    lut = np.zeros((near.max() + 1, 3), np.uint8); lut[near[skin > 0]] = px[..., :3][skin > 0]
    rgb = lut[near]
    yy, xx = np.mgrid[0:H, 0:W]; near_face = np.hypot(xx - face[0] * W, yy - face[1] * H) < face[2] * W
    closed = cv2.morphologyEx(rgb, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (6, 6)))
    lighter = cv2.morphologyEx(rgb, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))  # thin lines go, eyes stay
    rgb = np.where(near_face[..., None], lighter, closed)
    rgb = cv2.bilateralFilter(rgb, 9, 45, 7)
    grey = cv2.GaussianBlur(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY).astype(np.float32), (0, 0), 1.6)
    edge = np.hypot(cv2.Sobel(grey, cv2.CV_32F, 1, 0), cv2.Sobel(grey, cv2.CV_32F, 0, 1)) / 110
    weight = (np.minimum(edge, 1.2) + .03) * solid * np.where(near_face, 6, 1) + 1e-6
    outline, _ = cv2.findContours(solid, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    outline = [cv2.approxPolyDP(c, 2.4, True)[:, 0] for c in outline if cv2.contourArea(c) > 90]
    pts, gap = [], np.zeros((H, W), bool)
    def add(x, y, r):
        pts.append((x, y)); gap[max(0, y - r):y + r + 1, max(0, x - r):x + r + 1] = True
    for c in outline:
        for x, y in c: add(int(x), int(y), 5)
    for i in rng.choice(W * H, size=points * 16, p=(weight / weight.sum()).ravel()):
        y, x = divmod(int(i), W)
        if not gap[y, x]: add(x, y, (4 if edge[y, x] > .25 else 10) if near_face[y, x] else int(6 + 15 * (1 - min(1, weight[y, x])) ** 2))
        if len(pts) >= points + sum(map(len, outline)): break
    pts += [(-9, -9), (W + 9, -9), (-9, H + 9), (W + 9, H + 9)]
    tri = Delaunay(np.array(pts, float))
    which = np.where(solid.ravel() > 0, tri.find_simplex(np.c_[xx.ravel(), yy.ravel()].astype(float)), -1)
    order = np.argsort(which, kind='stable'); order = order[np.searchsorted(which[order], 0):]
    groups = np.split(order, np.flatnonzero(np.diff(which[order])) + 1); flat = rgb.reshape(-1, 3).astype(np.float32)
    big = Image.new('RGB', (W * 2, H * 2)); d = ImageDraw.Draw(big)
    for g in groups:
        c = np.median(flat[g], 0); c = 128 + (c - 128) * 1.08 + rng.uniform(-9, 9)  # a little contrast, and a facet's worth of light
        c = tuple(int(q) for q in np.clip(c, 0, 255))
        d.polygon([tuple(tri.points[i] * 2) for i in tri.simplices[which[g[0]]]], fill=c, outline=c)
    mask = np.zeros((H * 2, W * 2), np.uint8); cv2.fillPoly(mask, [c * 2 for c in outline], 255)
    big.putalpha(Image.fromarray(mask))
    return big.convert('RGBa').resize((W, H), Image.LANCZOS).convert('RGBA')


def main():
    folder, only = sys.argv[1], sys.argv[2:]
    os.makedirs(OUT, exist_ok=True)
    for seed, (game, (art, cx, cy, w, mirror, face)) in enumerate(ART.items()):
        if only and game not in only: continue
        im = Image.open(os.path.join(folder, f'{art}.png')).convert('RGBA'); size = im.width; h = w * H / W
        # premultiplied, so see-through pixels don't bleed colour into the edges
        part = im.convert('RGBa').transform((W, H), Image.AFFINE, (w * size / W, 0, (cx - w / 2) * size, 0, h * size / H, (cy - h / 2) * size), Image.BICUBIC).convert('RGBA')
        if mirror: part = part.transpose(Image.FLIP_LEFT_RIGHT)
        low_poly(part, seed, face).save(os.path.join(OUT, f'{game}.webp'), quality=82, alpha_quality=90, method=6)


if __name__ == '__main__':
    main()
