#!/usr/bin/env python3
"""Typeset the page's equations as inline SVG.

Each equation is set by LaTeX in Libertinus Math and converted to outlines
with dvisvgm. The result is sized in em
and filled with currentColor, so it scales with the surrounding text and follows
the light and dark themes.

Only needed when an equation changes (requires latex and dvisvgm):

    python scripts/build_equations.py

It writes src/assets/equations/<name>.svg; components inline them with
src/components/Equation.astro.
"""

from __future__ import annotations

import re
import subprocess
import tempfile
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/assets/equations"

EQUATIONS = {
    # FUTON, as on the paper's poster.
    "futon-series": r"\hat{\vct{s}}(\vct{x}) = \sum_{\vct{k}} \vct{w}^{(\vct{k})}\, \varphi_{k_1}(x_1) \cdots \varphi_{k_C}(x_C)",
    "futon-lowrank": r"\tns{W} = \sum_{r=1}^{R} \vct{u}_r^{(1)} \otimes \cdots \otimes \vct{u}_r^{(C)} \otimes \vct{v}_r",
}

TEMPLATE = r"""\documentclass[12pt]{article}
\usepackage[T1]{fontenc}
\usepackage{amsmath,amssymb,bm}
\usepackage{libertinus}
\usepackage{libertinust1math}
\usepackage[active,tightpage,displaymath]{preview}
\setlength\PreviewBorder{0.6pt}
\newcommand{\vct}[1]{\bm{#1}}
\newcommand{\tns}[1]{\bm{\mathcal{#1}}}
\pagestyle{empty}
\begin{document}
\begin{preview}$\displaystyle %s$\end{preview}
\end{document}
"""

EM = 12.0  # the document's font size in pt


def typeset(name: str, tex: str, work: Path) -> str:
    (work / f"{name}.tex").write_text(TEMPLATE % tex)
    subprocess.run(
        ["latex", "-interaction=batchmode", "-halt-on-error", f"{name}.tex"],
        cwd=work, check=True, stdout=subprocess.DEVNULL,
    )
    subprocess.run(
        ["dvisvgm", "--no-fonts", "--exact-bbox", "--currentcolor", "--precision=3",
         "--verbosity=1", "-o", f"{name}.svg", f"{name}.dvi"],
        cwd=work, check=True,
    )
    svg = (work / f"{name}.svg").read_text()

    # Size in em, and ids unique per equation so several can share a page.
    width = float(re.search(r"width='([\d.]+)pt'", svg).group(1))
    height = float(re.search(r"height='([\d.]+)pt'", svg).group(1))
    svg = re.sub(r"<\?xml[^>]*\?>\s*", "", svg)
    svg = re.sub(r"<!--.*?-->\s*", "", svg, flags=re.S)
    svg = re.sub(r"width='[\d.]+pt'", f"width='{width / EM:.3f}em'", svg, count=1)
    svg = re.sub(r"height='[\d.]+pt'", f"height='{height / EM:.3f}em'", svg, count=1)
    svg = re.sub(r"id='([^']+)'", rf"id='{name}-\1'", svg)
    svg = re.sub(r"xlink:href='#([^']+)'", rf"xlink:href='#{name}-\1'", svg)
    svg = svg.replace("<svg ", "<svg fill='currentColor' aria-hidden='true' focusable='false' ", 1)
    return re.sub(r">\s+<", "><", svg).strip() + "\n"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name, tex in EQUATIONS.items():
            svg = typeset(name, tex, Path(tmp))
            (OUT / f"{name}.svg").write_text(svg)
            print(f"{name:16s} {len(svg) / 1000:5.1f} kB")


if __name__ == "__main__":
    main()
