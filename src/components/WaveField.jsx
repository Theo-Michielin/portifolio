import { useEffect, useRef, useState } from 'react'
import { countReinforcedDirections, waveHeight } from '../waves'
import './WaveField.css'

const DOT_SPACING = 13
const LARGEST_DOT = 5.6
const SOURCE_RADIUS = 8
const RADIANS_PER_SECOND = 1.6

function drawWaves(canvas, { wavelength, sourceDistance, phase }) {
  const context = canvas.getContext('2d')
  const { clientWidth: width, clientHeight: height } = canvas
  const styles = getComputedStyle(canvas)
  const sources = [
    { x: width / 2, y: (height - sourceDistance) / 2 },
    { x: width / 2, y: (height + sourceDistance) / 2 },
  ]

  context.clearRect(0, 0, width, height)

  context.fillStyle = styles.color
  context.beginPath()
  for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
    for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
      const waveLevel = (waveHeight(x, y, sources, wavelength, phase) + 1) / 2
      const radius = waveLevel * LARGEST_DOT
      context.moveTo(x + radius, y)
      context.arc(x, y, radius, 0, Math.PI * 2)
    }
  }
  context.fill()

  context.fillStyle = styles.getPropertyValue('--source-color')
  for (const source of sources) {
    context.beginPath()
    context.arc(source.x, source.y, SOURCE_RADIUS, 0, Math.PI * 2)
    context.fill()
  }
}

// Ajusta a resolução do canvas ao tamanho na tela para os pontos ficarem nítidos.
function fitCanvasToScreen(canvas) {
  const pixelRatio = Math.min(window.devicePixelRatio, 2)
  canvas.width = canvas.clientWidth * pixelRatio
  canvas.height = canvas.clientHeight * pixelRatio
  canvas.getContext('2d').scale(pixelRatio, pixelRatio)
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function WaveField() {
  const canvasRef = useRef(null)
  const phaseRef = useRef(0)
  const [wavelength, setWavelength] = useState(78)
  const [sourceDistance, setSourceDistance] = useState(200)
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    const canvas = canvasRef.current
    const draw = () =>
      drawWaves(canvas, { wavelength, sourceDistance, phase: phaseRef.current })

    const resizeObserver = new ResizeObserver(() => {
      fitCanvasToScreen(canvas)
      draw()
    })
    resizeObserver.observe(canvas)

    return () => resizeObserver.disconnect()
  }, [wavelength, sourceDistance])

  useEffect(() => {
    if (!isPlaying) return

    const canvas = canvasRef.current
    let frameId
    let previousTime

    const animate = (time) => {
      const elapsedSeconds = (time - (previousTime ?? time)) / 1000
      previousTime = time
      phaseRef.current += elapsedSeconds * RADIANS_PER_SECOND
      drawWaves(canvas, { wavelength, sourceDistance, phase: phaseRef.current })
      frameId = requestAnimationFrame(animate)
    }

    // A animação só roda enquanto a figura está visível.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId)
      previousTime = undefined
      if (entry.isIntersecting) frameId = requestAnimationFrame(animate)
    })
    visibilityObserver.observe(canvas)

    return () => {
      visibilityObserver.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [isPlaying, wavelength, sourceDistance])

  const distanceInWavelengths = (sourceDistance / wavelength).toLocaleString('pt-BR', {
    maximumFractionDigits: 1,
  })
  const directions = countReinforcedDirections(sourceDistance, wavelength)

  return (
    <figure className="wave-field">
      <canvas
        ref={canvasRef}
        className="wave-field__canvas"
        role="img"
        aria-label="Simulação de duas ondas circulares que se cruzam. Os pontos crescem onde elas se somam e somem onde se anulam."
      />
      <figcaption className="wave-field__panel">
        <label className="wave-field__control">
          Distância entre as fontes
          <input
            type="range"
            min="40"
            max="280"
            value={sourceDistance}
            onChange={(event) => setSourceDistance(Number(event.target.value))}
          />
        </label>
        <label className="wave-field__control">
          Comprimento de onda
          <input
            type="range"
            min="52"
            max="130"
            value={wavelength}
            onChange={(event) => setWavelength(Number(event.target.value))}
          />
        </label>
        <button
          type="button"
          className="wave-field__toggle"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? 'Pausar' : 'Animar'}
        </button>
        <p className="wave-field__reading">
          Começo Engenharia Física na UFRGS, então a capa é uma simulação. Com as fontes a{' '}
          {distanceInWavelengths} comprimentos de onda, as ondas se reforçam em {directions}{' '}
          {directions === 1 ? 'direção' : 'direções'} de cada lado.
        </p>
      </figcaption>
    </figure>
  )
}
