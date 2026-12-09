# Math Tools

Interactive, single-page tools for calculus classes. Each tool lives in its own folder as one `index.html` file, so it runs in any browser and can be embedded in Canvas.

| Tool | Folder | Live address |
|---|---|---|
| Vector-valued function explorer | `vector-explorer/` | https://loganjester.github.io/math/vector-explorer/ |
| Volumes by slicing | `volumes-by-slicing/` | https://loganjester.github.io/math/volumes-by-slicing/ |
| Area in polar coordinates | `polar-area/` | https://loganjester.github.io/math/polar-area/ |

The home page, https://loganjester.github.io/math/, lists every tool.

## Adding a new tool

1. Make a new folder with a short, lowercase, hyphenated name (for example `related-rates/`).
2. Put the tool in that folder as `index.html`.
3. Add a line for it to the list in the top-level `index.html` and to the table above.

Don't rename folders once a tool is linked from Canvas: the address changes and the old links break.

## Embedding a tool in Canvas

Edit a Canvas page, open the HTML editor (`</>`), and paste:

```html
<iframe src="https://loganjester.github.io/math/vector-explorer/"
        width="100%" height="1100" style="border:0"
        title="Vector-valued function explorer" allowfullscreen></iframe>
```

## Vector-valued function explorer

Open it on a specific curve by adding the curve to the address:

```
https://loganjester.github.io/math/vector-explorer/?x=t^2&y=3t-t^2&t0=0&t1=3&t=2
```

`x` and `y` are the formulas, `t0` and `t1` the interval (they can use `pi`), and `t` the starting time. The tool's "Link to this curve" box builds this address for you.

## Area in polar coordinates

Shows the area swept out as θ increases, either inside one curve r = f(θ) or between an outer curve f and an inner curve g, with the integral ½∫r² dθ (or ½∫(f² − g²) dθ) beside it.

- Move θ with the slider, the play button, by dragging on the graph, or with the arrow keys.
- Switch to the sectors view to compare a sum of 1–60 sectors with the exact area.
- Area swept a second time shades noticeably darker (lighter in dark mode), so limits that trace a region twice stand out. Between two curves, any part where g is farther from the pole than f shades red as subtracted area.
- "Useful angles" lists where f = g and where r = 0 on 0 ≤ θ < 2π; click one to use it as a limit.

Type θ as `t` or `theta`, e.g. `1+cos(t)`, `2sin(3t)`, limits like `pi/6`. Recommended Canvas iframe height: 1150.
