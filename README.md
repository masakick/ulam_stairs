# Ulam Spiral × Prime Staircase

A 3D visualization in p5.js that combines two classic views of the primes:

- **Ulam spiral**: the integers 1, 2, 3, … are laid out on a square spiral, starting with 1 at the origin.
- **Prime staircase**: the prime-counting function π(n). The height steps up by one level each time a prime appears.

Each integer *n* is drawn as a box at its Ulam-spiral position (x, y), at height π(n). Primes are drawn in bright cyan, and all other integers in dark teal.

![preview](preview.png)

## What you see

The ring at radius *r* holds about 4r² integers, so the height grows roughly like 4r² / ln(4r²). The whole structure forms a bowl, and the diagonal lines that the Ulam spiral is known for show up as small steps on its surface.

## Running it

Open `index.html` in a browser. p5.js is loaded from a CDN, and the primes are computed in the sketch, so no data files or local server are needed.

You can also paste the contents of `sketch.js` into the [p5.js Web Editor](https://editor.p5js.org/).

### Controls

| Action | Effect |
| --- | --- |
| Drag | Rotate |
| Scroll | Zoom |
| Right-drag | Pan |

## Parameters

These are set at the top of `sketch.js`:

| Name | Default | Description |
| --- | --- | --- |
| `N` | `10000` | Draws the integers 1 to N−1 |
| `unitSize` | `4` | Spacing between neighboring points on the spiral |
| `dotSize` | `4` | Size of each box |
| `zScale` | `0.1` | Height gained per prime, as a fraction of `unitSize` |

## Implementation notes

- Primes are found with a sieve of Eratosthenes.
- The scene never changes, so all boxes are merged into two geometries (primes and non-primes) once with `buildGeometry()`. `draw()` then makes only two `model()` calls.
- `buildGeometry()` keeps the fill color used at build time as vertex colors. `clearColors()` removes them so that `fill()` and `specularMaterial()` in `draw()` take effect.
- Requires p5.js 1.9 or later, because of `buildGeometry()` and `clearColors()`. `index.html` loads p5.js 1.11.3.

## Files

```
index.html    page that loads p5.js and the sketch
sketch.js     the sketch
preview.png   screenshot
LICENSE       license text (CC BY 4.0)
```

## License

© 2026 Masaki Yamabe

This work is licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may share and adapt it, including for commercial use, as long as you give appropriate credit. See [LICENSE](LICENSE) for the full text.
