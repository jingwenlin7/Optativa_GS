// Tarea 5 · H2: cada pulsación cambia el color del título.
// El estado guarda la POSICIÓN del color en la lista; al llegar al final vuelve al 0.
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const COLORS = ['red', 'green', 'blue', 'orange', 'purple']

export function ComponentH2() {
  const [colorIndex, setColorIndex] = useState(0)

  const handleClick = () => {
    setColorIndex((prev) => (prev + 1) % COLORS.length)
  }

  return (
    <section className="flex items-center gap-4">
      <h2 className="text-2xl font-semibold" style={{ color: COLORS[colorIndex] }}>
        Este título cambia de color
      </h2>
      <Button onClick={handleClick}>Cambiar color</Button>
    </section>
  )
}
