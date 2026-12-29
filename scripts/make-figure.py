#!/usr/bin/env python3
"""径向量子化 (radial quantization) 图形生成器 → 静态 SVG。

共形场论把柱面 R x S^1 上的量子化映到平面：w = exp(z)，z = sigma + i*tau。
- 柱面上 sigma = const 的等时面  -> 平面上以原点为心的圆，半径 r = exp(sigma)
- 柱面上 tau  = const 的时间流线 -> 平面上过原点的径向射线
把柱面上的矩形映成环扇形。径向按等比数列分割，角度按等差数列分割。
"""
from __future__ import annotations

import argparse
import math
from pathlib import Path

UNIT = 26.0
RATIO = 1.6
RAYS = 6


def sector(r: float) -> str:
    angle = 2 * math.pi / RAYS
    x, y = r * math.cos(angle), r * math.sin(angle)
    return f"M0 0H{r:.3f}A{r:.3f} {r:.3f} 0 0 1 {x:.3f} {y:.3f}Z"


def build(accent: str) -> str:
    inks = ["aubergine", "accent", "bg", "text", "bg", "accent"]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-107 -107 214 214">']
    for k in range(3, -4, -1):
        wedge = sector(UNIT * RATIO**k)
        for j in range(RAYS):
            angle = 360 * j / RAYS - 20
            ink = inks[(j + k) % RAYS]
            svg.append(f'<path transform="rotate({angle})" d="{wedge}" fill="var(--{ink})"/>')
    svg.append(f'<circle r="3" fill="{accent}"/></svg>')
    return "".join(svg)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--accent", default="var(--accent)", help="accent 落点的填充色")
    ap.add_argument("--out", default="src/assets/figures/radial-quantization.svg")
    args = ap.parse_args()

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    svg = build(args.accent)
    out.write_text(svg + "\n", encoding="utf-8")
    print(f"{out}  {len(svg)} bytes  "
          f"7 等时面 / {RAYS} 流线 / 半径比 {RATIO}")


if __name__ == "__main__":
    main()
