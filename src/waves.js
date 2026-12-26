// Raio de cada crista que saiu da fonte. A fase vai de 0 a 1 e, a cada volta,
// uma crista ocupa o lugar da seguinte.
export function crestRadii(reach, wavelength, phase) {
  const radii = []
  for (let radius = phase * wavelength; radius < reach; radius += wavelength) {
    radii.push(radius)
  }
  return radii
}

// Pontos em que duas cristas circulares se cruzam: a interseção de dois círculos.
// É ali que as duas ondas se somam.
export function crestCrossings(first, firstRadius, second, secondRadius) {
  const deltaX = second.x - first.x
  const deltaY = second.y - first.y
  const distance = Math.hypot(deltaX, deltaY)

  const tooFar = distance > firstRadius + secondRadius
  const oneInsideTheOther = distance < Math.abs(firstRadius - secondRadius)
  if (distance === 0 || tooFar || oneInsideTheOther) return []

  // Distância da primeira fonte até a reta que passa pelos dois cruzamentos.
  const along = (distance ** 2 + firstRadius ** 2 - secondRadius ** 2) / (2 * distance)
  // Distância de cada cruzamento até a reta que liga as fontes.
  const across = Math.sqrt(Math.max(0, firstRadius ** 2 - along ** 2))

  const middleX = first.x + (along * deltaX) / distance
  const middleY = first.y + (along * deltaY) / distance
  const offsetX = (across * deltaY) / distance
  const offsetY = (across * deltaX) / distance

  return [
    { x: middleX + offsetX, y: middleY - offsetY },
    { x: middleX - offsetX, y: middleY + offsetY },
  ]
}
