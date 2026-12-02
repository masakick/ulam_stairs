// Ulam spiral x prime staircase (p5.js version)
// - Standard Ulam spiral with 1 at the origin (draw first, then move)
// - unitSize is applied to the coordinates only once
// - The shape never changes, so it is merged with buildGeometry() in setup()
//   and draw() only calls model()
// Drag to rotate, scroll to zoom (orbitControl)

const N = 10000;      // draw 1 to N-1
const unitSize = 4;   // spacing between points
const dotSize = 4;    // box size
const zScale = 0.1;   // rise per prime (as a fraction of unitSize)

let primeGeom, otherGeom;
let maxZ = 0;

function setup() {
  createCanvas(1024, 768, WEBGL);
  noStroke();

  const isPrime = sieve(N);
  const primePos = [];
  const otherPos = [];

  // current position (grid units)
  let x = 0, y = 0, z = 0;
  // direction of the next step
  let dx = 0, dy = 0;
  let n = 1;

  for (let i = 1; i < N; i++) {
    // step up one level for each prime
    if (isPrime[i]) z += 1;

    // record the current position first (i = 1 sits at the origin)
    const p = [x * unitSize, y * unitSize, z * unitSize * zScale];
    (isPrime[i] ? primePos : otherPos).push(p);

    // then move to the next position
    if (n * n + 1 === i) {
      dy = (n % 2) * 2 - 1;
      dx = 0;
      n++;
    } else if (n * n - n + 1 === i) {
      dx = (n % 2) * 2 - 1;
      dy = 0;
    }
    x += dx;
    y += dy;
  }
  maxZ = z * unitSize * zScale;

  primeGeom = buildBoxes(primePos);
  otherGeom = buildBoxes(otherPos);

  // initial view: looking down at an angle, with +z pointing up on screen
  camera(0, 750, 450, 0, 0, maxZ / 2, 0, 0, -1);
}

function draw() {
  background(0);
  orbitControl();

  // lighting
  ambientLight(128);
  specularColor(204);
  directionalLight(128, 128, 128, 1, 1, 0);
  shininess(20);

  // primes
  fill(0, 200, 200);
  specularMaterial(0, 200, 200);
  model(primeGeom);

  // non-primes
  fill(0, 64, 64);
  specularMaterial(0, 64, 64);
  model(otherGeom);
}

// merge boxes at the given positions into a single geometry
function buildBoxes(list) {
  const g = buildGeometry(() => {
    for (const [x, y, z] of list) {
      push();
      translate(x, y, z);
      box(dotSize);
      pop();
    }
  });
  // the fill color at build time is kept as vertex colors;
  // clear them so fill() in draw() takes effect
  g.clearColors();
  return g;
}

// sieve of Eratosthenes: isPrime[i] is true when i is prime
function sieve(n) {
  const isPrime = new Array(n).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;
  for (let i = 2; i * i < n; i++) {
    if (!isPrime[i]) continue;
    for (let j = i * i; j < n; j += i) isPrime[j] = false;
  }
  return isPrime;
}
