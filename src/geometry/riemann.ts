// Project the cover w³ = z⁴ − 1 on 1 ≤ |z| ≤ R. Keep t unwrapped: using
// the principal argument of z⁴ − 1 would jump sheets at every branch cut.
export const radius = 1.58
const tau = 2 * Math.PI
const spin = 0.15
const roll = -0.25
const phase = (14 * Math.PI) / 180
const height = 0.6 / Math.cbrt(radius)
type Point = [number, number]

function project(t: number, r: number): Point {
  // z⁴ − 1 = exp(4it) (r⁴ − exp(−4it)). The second factor stays in the right half-plane.
  const a = r ** 4 - Math.cos(4 * t)
  const b = Math.sin(4 * t)
  const modulus = Math.hypot(a, b)
  const w = modulus < 1e-12 ? 0 : Math.cbrt(modulus) * Math.cos(phase + (4 * t + Math.atan2(b, a)) / 3)
  const x = r * Math.cos(t + spin)
  const y = 0.24 * r * Math.sin(t + spin) - height * w
  return [x * Math.cos(roll) - y * Math.sin(roll), x * Math.sin(roll) + y * Math.cos(roll)]
}

// One plate per half-turn. Split the inner edge at the four branch points
// and sample cubically near them to resolve the cube-root cusps.
function sector(i: number) {
  const start = i * Math.PI - spin
  const end = start + Math.PI
  const pts: Point[] = []
  for (let j = 0; j <= 144; j++) pts.push(project(start + (j * Math.PI) / 144, radius))
  for (let j = 39; j > 0; j--) pts.push(project(end, 1 + (radius - 1) * (j / 40) ** 3))

  const cuts = [end, i * Math.PI + Math.PI / 2, i * Math.PI, start]
  for (let k = 1; k < cuts.length; k++) {
    for (let j = 0; j < 96; j++) {
      const f = j / 96
      const u = f < 0.5 ? 4 * f ** 3 : 1 - 4 * (1 - f) ** 3
      pts.push(project(cuts[k - 1] + (cuts[k] - cuts[k - 1]) * u, 1))
    }
  }
  for (let j = 0; j < 40; j++) pts.push(project(start, 1 + (radius - 1) * (j / 40) ** 3))
  return pts
}

const inks = ['text', 'aubergine', 'accent', 'text', 'text', 'aubergine']
const plates = [1, 3, 5, 0, 2, 4].map(i => ({ ink: inks[i], points: sector(i) }))
const points = plates.flatMap(plate => plate.points)
const xs = points.map(([x]) => x)
const ys = points.map(([, y]) => y)
const cx = (Math.max(...xs) + Math.min(...xs)) / 2
const cy = (Math.max(...ys) + Math.min(...ys)) / 2
const scale = Math.min(
  308 / (Math.max(...xs) - Math.min(...xs)),
  247 / (Math.max(...ys) - Math.min(...ys)),
)

function xy([x, y]: Point): Point {
  return [+((x - cx) * scale).toFixed(3), +((y - cy) * scale).toFixed(3)]
}

export const surface = plates.map(({ ink, points }) => ({
  fill: `var(--${ink})`,
  path: `M${points.map(xy).join('L')}Z`,
}))

// Each lap encloses four simple zeros, advancing w by 4/3 of a turn.
function lift(laps: number) {
  return xy(project(tau * laps, radius))
}

export const roots = [0, 1, 2].map(lift)
const subdivisions = 288
const trails = [0, 1, 2].map(i =>
  Array.from({ length: subdivisions }, (_, j) => lift(i + j / subdivisions)),
)

export interface Trace {
  w: Point
  z: Point
  path: string
}

export function orbit(lap: number, progress: number): Trace {
  const w = lift(lap + progress)
  const t = tau * progress
  return {
    w,
    z: [Math.cos(t), -Math.sin(t)],
    path: `M${trails[lap].slice(0, Math.ceil(progress * subdivisions)).concat([w]).join('L')}`,
  }
}
