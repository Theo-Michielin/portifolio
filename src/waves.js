const FULL_TURN = Math.PI * 2

// Soma de duas ondas de mesma amplitude no ponto (x, y).
// O resultado vai de -1 (as ondas se anulam) a 1 (as ondas se reforçam).
export function waveHeight(x, y, sources, wavelength, phase) {
  const [first, second] = sources.map((source) => {
    const distance = Math.hypot(x - source.x, y - source.y)
    return Math.cos((distance / wavelength) * FULL_TURN - phase)
  })

  return (first + second) / 2
}

// Há reforço quando a diferença de caminho é um número inteiro de
// comprimentos de onda: d · sen(θ) = m · λ, com |m| ≤ d / λ.
export function countReinforcedDirections(sourceDistance, wavelength) {
  return 2 * Math.floor(sourceDistance / wavelength) + 1
}
