import { useEffect, useRef } from 'react'
import { crestCrossings, crestRadii } from '../waves'
import './WaveField.css'

const CRESTS_PER_SECOND = 0.35
const FULL_TURN = Math.PI * 2

function isNarrow(canvas) {
  return canvas.clientWidth < 700
}

function wavelengthFor(canvas) {
  return isNarrow(canvas) ? 38 : 54
}

// A onda perde força quanto mais longe está da fonte.
function strengthAt(radius, reach) {
  return (1 - radius / reach) ** 1.4
}

function drawCrests(context, source, radii, reach) {
  for (const radius of radii) {
    context.globalAlpha = 0.34 * strengthAt(radius, reach)
    context.beginPath()
    context.arc(source.x, source.y, radius, 0, FULL_TURN)
    context.stroke()
  }
}

function drawWaves(canvas, first, second, phase) {
  const context = canvas.getContext('2d')
  const { clientWidth: width, clientHeight: height } = canvas
  const styles = getComputedStyle(canvas)
  const wavelength = wavelengthFor(canvas)
  const firstReach = Math.hypot(width, height) * 0.8
  const secondReach = firstReach * 0.5
  const firstRadii = crestRadii(firstReach, wavelength, phase)
  const secondRadii = crestRadii(secondReach, wavelength, phase)

  context.clearRect(0, 0, width, height)
  context.strokeStyle = styles.color
  context.lineWidth = 1
  drawCrests(context, first, firstRadii, firstReach)
  drawCrests(context, second, secondRadii, secondReach)

  context.fillStyle = styles.getPropertyValue('--accent')
  for (const firstRadius of firstRadii) {
    for (const secondRadius of secondRadii) {
      const strength =
        strengthAt(firstRadius, firstReach) * strengthAt(secondRadius, secondReach)
      context.globalAlpha = Math.min(1, strength * 3)
      for (const point of crestCrossings(first, firstRadius, second, secondRadius)) {
        context.beginPath()
        context.arc(point.x, point.y, 1 + 4 * strength, 0, FULL_TURN)
        context.fill()
      }
    }
  }
}

// Marca de onde sai a onda de quem está visitando o site.
function drawVisitor(canvas, position) {
  const context = canvas.getContext('2d')
  const styles = getComputedStyle(canvas)

  context.globalAlpha = 1
  context.fillStyle = styles.getPropertyValue('--ink')
  context.beginPath()
  context.arc(position.x, position.y, 5, 0, FULL_TURN)
  context.roundRect(position.x + 12, position.y - 14, 56, 28, 14)
  context.fill()

  context.fillStyle = styles.getPropertyValue('--ground')
  context.font = `500 17px ${styles.fontFamily}`
  context.textAlign = 'center'
  context.fillText('você', position.x + 40, position.y + 5)
}

// Ajusta a resolução do canvas ao tamanho na tela para as linhas ficarem nítidas.
function fitCanvasToScreen(canvas) {
  const pixelRatio = Math.min(window.devicePixelRatio, 2)
  canvas.width = canvas.clientWidth * pixelRatio
  canvas.height = canvas.clientHeight * pixelRatio
  canvas.getContext('2d').scale(pixelRatio, pixelRatio)
}

function centerOf(element, canvas) {
  const box = element.getBoundingClientRect()
  const canvasBox = canvas.getBoundingClientRect()
  return {
    x: box.left + box.width / 2 - canvasBox.left,
    y: box.top + box.height / 2 - canvasBox.top,
  }
}

// Sem cursor, a segunda fonte passeia devagar, abaixo e à esquerda da primeira.
function restingPosition(canvas, first, time) {
  const wavelength = wavelengthFor(canvas)
  const crestsBelow = isNarrow(canvas) ? 1.2 : 4.2
  return {
    x: Math.max(24, first.x - wavelength * (5.4 + 0.6 * Math.sin(time * 0.3))),
    y: first.y + wavelength * (crestsBelow + 0.4 * Math.cos(time * 0.23)),
  }
}

// Ondas que saem de um elemento (sourceRef) e se cruzam com as do cursor.
export function WaveField({ sourceRef, isMoving }) {
  const canvasRef = useRef(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const area = canvas.parentElement
    const rest = () =>
      restingPosition(canvas, centerOf(sourceRef.current, canvas), timeRef.current)
    let pointer = null
    let second = rest()
    let frameId
    let previousTime

    const draw = () => {
      const phase = (timeRef.current * CRESTS_PER_SECOND) % 1
      drawWaves(canvas, centerOf(sourceRef.current, canvas), second, phase)
      drawVisitor(canvas, second)
    }

    const animate = (now) => {
      const elapsedSeconds = Math.min((now - (previousTime ?? now)) / 1000, 0.1)
      previousTime = now
      timeRef.current += elapsedSeconds

      // A segunda fonte segue o cursor com um pequeno atraso.
      const target = pointer ?? rest()
      const step = 1 - Math.exp(-elapsedSeconds * 5)
      second = {
        x: second.x + (target.x - second.x) * step,
        y: second.y + (target.y - second.y) * step,
      }

      draw()
      frameId = requestAnimationFrame(animate)
    }

    const followPointer = (event) => {
      const box = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
      if (!isMoving) {
        second = pointer
        draw()
      }
    }
    const forgetPointer = () => {
      pointer = null
    }

    const resizeObserver = new ResizeObserver(() => {
      fitCanvasToScreen(canvas)
      if (!pointer) second = rest()
      draw()
    })

    // A animação só roda enquanto a figura está visível.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId)
      previousTime = undefined
      if (isMoving && entry.isIntersecting) frameId = requestAnimationFrame(animate)
    })

    // O nome "você" usa a fonte do site, que pode chegar depois do primeiro desenho.
    document.fonts.ready.then(draw)
    resizeObserver.observe(canvas)
    resizeObserver.observe(sourceRef.current)
    visibilityObserver.observe(canvas)
    area.addEventListener('pointermove', followPointer)
    area.addEventListener('pointerdown', followPointer)
    area.addEventListener('pointerleave', forgetPointer)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      area.removeEventListener('pointermove', followPointer)
      area.removeEventListener('pointerdown', followPointer)
      area.removeEventListener('pointerleave', forgetPointer)
    }
  }, [sourceRef, isMoving])

  return <canvas ref={canvasRef} className="wave-field" aria-hidden="true" />
}
