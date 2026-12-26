import { crestCrossings, crestRadii } from '../waves'
import './VersionWaves.css'

const before = { x: 165, y: 175 }
const after = { x: 435, y: 175 }
const radii = crestRadii(330, 38, 1).slice(1)

const crossings = radii.flatMap((beforeRadius) =>
  radii.flatMap((afterRadius) => crestCrossings(before, beforeRadius, after, afterRadius)),
)

// O mesmo desenho da capa, parado: a versão antiga encontra a nova.
export function VersionWaves() {
  return (
    <svg
      className="version-waves"
      viewBox="0 0 600 350"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ondas saindo do PHP 7.4 e do PHP 8.4 se encontram no meio."
    >
      {[before, after].map((source) =>
        radii.map((radius) => (
          <circle
            key={`${source.x}-${radius}`}
            className="version-waves__crest"
            cx={source.x}
            cy={source.y}
            r={radius}
            opacity={1 - radius / 330}
          />
        )),
      )}
      {crossings.map((point) => (
        <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="3" />
      ))}
      <g className="version-waves__labels">
        <circle cx={before.x} cy={before.y} r="58" />
        <circle cx={after.x} cy={after.y} r="58" />
        <text x={before.x} y={before.y}>
          7.4
        </text>
        <text x={after.x} y={after.y}>
          8.4
        </text>
      </g>
    </svg>
  )
}
